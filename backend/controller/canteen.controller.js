import { CanteenItem } from "../model/AdminModels.js";

export async function createItem(req, res) {
  const { name, price, stock = 0 } = req.body || {};
  const item = await CanteenItem.create({ name, price, stock });
  return res.status(201).json(item);
}

export async function orderItem(req, res) {
  const { itemId, quantity = 1 } = req.body || {};
  const item = await CanteenItem.findById(itemId);
  if (!item) return res.status(404).json({ error: "Not found" });
  if (item.stock < quantity)
    return res.status(400).json({ error: "Insufficient stock" });
  item.stock -= quantity;
  await item.save();
  return res.json(item);
}
