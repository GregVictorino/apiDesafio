function isPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isValidDate(value) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

function validateItem(item) {
  if (!item || typeof item !== "object") {
    return "Cada item deve ser um objeto valido.";
  }
  if (item.idItem === undefined || item.idItem === null || item.idItem === "") {
    return "idItem e obrigatorio.";
  }
  if (!isPositiveNumber(item.quantidadeItem)) {
    return "quantidadeItem deve ser um numero maior ou igual a zero.";
  }
  if (!isPositiveNumber(item.valorItem)) {
    return "valorItem deve ser um numero maior ou igual a zero.";
  }
  if (Number.isNaN(Number(item.idItem))) {
    return "idItem deve ser numerico.";
  }

  return null;
}

function validateCreateOrderPayload(payload) {
  if (!payload || typeof payload !== "object") {
    return "Body da requisicao invalido.";
  }
  if (!payload.numeroPedido || typeof payload.numeroPedido !== "string") {
    return "numeroPedido e obrigatorio e deve ser string.";
  }
  if (!isPositiveNumber(payload.valorTotal)) {
    return "valorTotal e obrigatorio e deve ser numero maior ou igual a zero.";
  }
  if (!payload.dataCriacao || !isValidDate(payload.dataCriacao)) {
    return "dataCriacao e obrigatoria e deve ser uma data valida.";
  }
  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    return "items e obrigatorio e deve conter pelo menos um item.";
  }

  for (const item of payload.items) {
    const itemError = validateItem(item);
    if (itemError) {
      return itemError;
    }
  }

  return null;
}

function validateUpdateOrderPayload(payload) {
  if (!payload || typeof payload !== "object") {
    return "Body da requisicao invalido.";
  }

  const hasAtLeastOneField =
    payload.numeroPedido !== undefined ||
    payload.valorTotal !== undefined ||
    payload.dataCriacao !== undefined ||
    payload.items !== undefined;

  if (!hasAtLeastOneField) {
    return "Informe ao menos um campo para atualizar.";
  }

  if (payload.numeroPedido !== undefined && typeof payload.numeroPedido !== "string") {
    return "numeroPedido deve ser string.";
  }
  if (payload.valorTotal !== undefined && !isPositiveNumber(payload.valorTotal)) {
    return "valorTotal deve ser numero maior ou igual a zero.";
  }
  if (payload.dataCriacao !== undefined && !isValidDate(payload.dataCriacao)) {
    return "dataCriacao deve ser uma data valida.";
  }
  if (payload.items !== undefined) {
    if (!Array.isArray(payload.items) || payload.items.length === 0) {
      return "items deve conter pelo menos um item.";
    }

    for (const item of payload.items) {
      const itemError = validateItem(item);
      if (itemError) {
        return itemError;
      }
    }
  }

  return null;
}

module.exports = {
  validateCreateOrderPayload,
  validateUpdateOrderPayload
};
