const db = require("../db/connection");

function getItemsByOrderId(orderId) {
  const itemRows = db
    .prepare(
      `
      SELECT productId, quantity, price
      FROM "Items"
      WHERE orderId = ?
      ORDER BY id ASC
    `
    )
    .all(orderId);

  return itemRows.map((row) => ({
    productId: row.productId,
    quantity: row.quantity,
    price: row.price
  }));
}

function getOrderById(orderId) {
  const orderRow = db
    .prepare(
      `
      SELECT orderId, value, creationDate
      FROM "Order"
      WHERE orderId = ?
    `
    )
    .get(orderId);

  if (!orderRow) {
    return null;
  }

  return {
    orderId: orderRow.orderId,
    value: orderRow.value,
    creationDate: orderRow.creationDate,
    items: getItemsByOrderId(orderId)
  };
}

const createOrderTransaction = db.transaction((order) => {
  db.prepare(
    `
      INSERT INTO "Order" (orderId, value, creationDate)
      VALUES (?, ?, ?)
    `
  ).run(order.orderId, order.value, order.creationDate);

  const insertItemStmt = db.prepare(
    `
      INSERT INTO "Items" (orderId, productId, quantity, price)
      VALUES (?, ?, ?, ?)
    `
  );

  for (const item of order.items) {
    insertItemStmt.run(order.orderId, item.productId, item.quantity, item.price);
  }
});

function createOrder(order) {
  createOrderTransaction(order);
  return getOrderById(order.orderId);
}

function getAllOrders() {
  const orders = db.prepare(`SELECT orderId FROM "Order" ORDER BY creationDate DESC`).all();
  return orders.map((row) => getOrderById(row.orderId));
}

const updateOrderTransaction = db.transaction((orderId, changes) => {
  if (changes.value !== undefined || changes.creationDate !== undefined) {
    const current = db
      .prepare(
        `
          SELECT value, creationDate
          FROM "Order"
          WHERE orderId = ?
        `
      )
      .get(orderId);

    db.prepare(
      `
        UPDATE "Order"
        SET value = ?, creationDate = ?
        WHERE orderId = ?
      `
    ).run(
      changes.value !== undefined ? changes.value : current.value,
      changes.creationDate !== undefined ? changes.creationDate : current.creationDate,
      orderId
    );
  }

  if (changes.items !== undefined) {
    db.prepare(`DELETE FROM "Items" WHERE orderId = ?`).run(orderId);

    const insertItemStmt = db.prepare(
      `
        INSERT INTO "Items" (orderId, productId, quantity, price)
        VALUES (?, ?, ?, ?)
      `
    );

    for (const item of changes.items) {
      insertItemStmt.run(orderId, item.productId, item.quantity, item.price);
    }
  }
});

function updateOrder(orderId, changes) {
  const existing = getOrderById(orderId);
  if (!existing) {
    return null;
  }

  updateOrderTransaction(orderId, changes);
  return getOrderById(orderId);
}

function deleteOrder(orderId) {
  const result = db.prepare(`DELETE FROM "Order" WHERE orderId = ?`).run(orderId);
  return result.changes > 0;
}

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrder
};
