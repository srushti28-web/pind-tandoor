import { randomBytes } from "node:crypto";

import { Branch } from "../models/Branch.js";
import { MenuItem } from "../models/MenuItem.js";
import { BranchMenuItem } from "../models/BranchMenuItem.js";
import { Order } from "../models/Order.js";

import { HttpError } from "../utils/HttpError.js";

export const createOrder = async (req, res) => {
  const { branchId, items, customer, type, expectedTotal } = req.body ;
  if (!(await Branch.exists({ _id: branchId, active: true }))) throw new HttpError(404, "That branch is not taking orders");
  const ids = items.map((i) => i.menuItemId);
  const [links, dishes] = await Promise.all([
    BranchMenuItem.find({ branchId, menuItemId: { $in: ids }, available: true }).lean(),
    MenuItem.find({ _id: { $in: ids } }).lean(),
  ]);
  const lines = items.map((i) => {
    const l = links.find((x) => String(x.menuItemId) === i.menuItemId);
    const d = dishes.find((x) => String(x._id) === i.menuItemId);
    if (!l || !d) throw new HttpError(409, "Some dishes are no longer available. Review your cart.");
    const extras = [...new Set(i.extras)].map((name) => {
      const e = d.extras.find((x) => x.name === name);
      if (!e) throw new HttpError(409, "An extra is no longer offered. Review your cart.");
      return e;
    });
    return {
      menuItemId: i.menuItemId, quantity: i.quantity, name: d.name,
      price: l.price + extras.reduce((s, e) => s + e.price, 0),
      options: [d.spicy && i.spice, ...extras.map((e) => e.name)].filter(Boolean).join(", "),
    };
  });
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const deliveryFee = type === "delivery" && subtotal < 600 ? 40 : 0;
  const total = subtotal + deliveryFee;
  if (total !== expectedTotal) throw new HttpError(409, "Prices have changed. Review your cart and order again.");
  const reference = "PT-" + randomBytes(6).toString("hex").toUpperCase();
  await Order.create({ reference, branchId, items: lines, customer, type, deliveryFee, total });
  res.status(201).json({ reference });
};

export const getOrder = async (req, res) => {
  const order = await Order.findOne({ reference: String(req.params.reference) }).lean();
  if (!order) throw new HttpError(404, "Order not found");
  const branch = await Branch.findById(order.branchId).lean();
  // Customer details are deliberately not returned.
  res.json({ reference: order.reference, status: order.status, total: order.total, items: order.items, type: order.type, deliveryFee: order.deliveryFee,
    branch: branch && { name: branch.name, address: branch.address, phone: branch.phone } });
};
