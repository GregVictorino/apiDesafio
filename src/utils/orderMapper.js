function parseOrderId(numeroPedido) {
  const value = String(numeroPedido || "").trim();
  if (!value) {
    return "";
  }

  return value.split("-")[0];
}

function parseCreationDate(dateInput) {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toISOString();
}

function mapIncomingOrderToPersisted(input) {
  return {
    orderId: parseOrderId(input.numeroPedido),
    value: input.valorTotal,
    creationDate: parseCreationDate(input.dataCriacao),
    items: (input.items || []).map((item) => ({
      productId: Number(item.idItem),
      quantity: Number(item.quantidadeItem),
      price: Number(item.valorItem)
    }))
  };
}

function mapIncomingOrderToPartialPersisted(input) {
  const mapped = {};

  if (input.numeroPedido !== undefined) {
    mapped.orderId = parseOrderId(input.numeroPedido);
  }
  if (input.valorTotal !== undefined) {
    mapped.value = input.valorTotal;
  }
  if (input.dataCriacao !== undefined) {
    mapped.creationDate = parseCreationDate(input.dataCriacao);
  }
  if (input.items !== undefined) {
    mapped.items = input.items.map((item) => ({
      productId: Number(item.idItem),
      quantity: Number(item.quantidadeItem),
      price: Number(item.valorItem)
    }));
  }

  return mapped;
}

module.exports = {
  parseOrderId,
  parseCreationDate,
  mapIncomingOrderToPersisted,
  mapIncomingOrderToPartialPersisted
};
