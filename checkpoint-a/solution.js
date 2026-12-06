// Checkpoint A — your work goes in this file.
//
// Read checkpoint-a/spec.md. It was written for your GitHub account and it is
// the only description of the task that matters.
//
// Check your work with:  npm test a

import { findAllOrders, findOrderById } from "./orders-db.js";

// 1. Every order from the database.
export async function loadOrders() {
  const orders = await findAllOrders();
  return orders;
}

// 2. Only the orders from Giza that are paid.
export function myOrders(orders) {
  return orders.filter((order) => order.city === "Giza" && order.status === "paid");
}

// 3. Total revenue: price * quantity, added up for every order.
export function summarize(orders) {
  return orders.reduce((total, order) => total + order.price * order.quantity, 0);
}

// 4. A label for one order, or a "not found" message. Never throws.
export async function describeOrder(id) {
  try {
    const order = await findOrderById(id);
    const { quantity, item, student } = order;
    return `${quantity} x ${item} for ${student}`;
  } catch (error) {
    return `Order ${id} not found`;
  }
}

// 5. JSON text keeping only item and quantity from each order.
export function toJsonLines(orders) {
  const lines = orders.map((order) => ({ item: order.item, quantity: order.quantity }));
  return JSON.stringify(lines);
}
