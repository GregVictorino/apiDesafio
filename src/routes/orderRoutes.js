const express = require("express");
const HttpError = require("../errors/httpError");
const {
  validateCreateOrderPayload,
  validateUpdateOrderPayload
} = require("../utils/validators");
const {
  mapIncomingOrderToPersisted,
  mapIncomingOrderToPartialPersisted
} = require("../utils/orderMapper");
const {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrder
} = require("../repositories/orderRepository");

const router = express.Router();

router.post("/order", (req, res, next) => {
  try {
    const validationError = validateCreateOrderPayload(req.body);
    if (validationError) {
      throw new HttpError(400, validationError);
    }

    const mappedOrder = mapIncomingOrderToPersisted(req.body);
    if (!mappedOrder.creationDate) {
      throw new HttpError(400, "dataCriacao invalida.");
    }
    if (!mappedOrder.orderId) {
      throw new HttpError(400, "numeroPedido invalido.");
    }

    let createdOrder;
    try {
      createdOrder = createOrder(mappedOrder);
    } catch (err) {
      if (String(err.message).includes("UNIQUE")) {
        throw new HttpError(409, "Pedido com esse orderId ja existe.");
      }
      throw err;
    }

    return res.status(201).json(createdOrder);
  } catch (err) {
    return next(err);
  }
});

router.get("/order/list", (_req, res, next) => {
  try {
    const orders = getAllOrders();
    return res.status(200).json(orders);
  } catch (err) {
    return next(err);
  }
});

router.get("/order/:orderId", (req, res, next) => {
  try {
    const order = getOrderById(req.params.orderId);
    if (!order) {
      throw new HttpError(404, "Pedido nao encontrado.");
    }

    return res.status(200).json(order);
  } catch (err) {
    return next(err);
  }
});

router.put("/order/:orderId", (req, res, next) => {
  try {
    const validationError = validateUpdateOrderPayload(req.body);
    if (validationError) {
      throw new HttpError(400, validationError);
    }

    const mappedPayload = mapIncomingOrderToPartialPersisted(req.body);
    if (mappedPayload.creationDate === null) {
      throw new HttpError(400, "dataCriacao invalida.");
    }
    if (mappedPayload.orderId && mappedPayload.orderId !== req.params.orderId) {
      throw new HttpError(400, "numeroPedido no body difere do orderId da URL.");
    }

    const updatedOrder = updateOrder(req.params.orderId, mappedPayload);
    if (!updatedOrder) {
      throw new HttpError(404, "Pedido nao encontrado.");
    }

    return res.status(200).json(updatedOrder);
  } catch (err) {
    return next(err);
  }
});

router.delete("/order/:orderId", (req, res, next) => {
  try {
    const deleted = deleteOrder(req.params.orderId);
    if (!deleted) {
      throw new HttpError(404, "Pedido nao encontrado.");
    }

    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
