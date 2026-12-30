import { Schema, model } from "mongoose";
import { str, num, ref } from "./fields.js";

export const Order = model("Order", new Schema({
  reference: { ...str, unique: true },
  branchId: ref("Branch"),
  items: [{ menuItemId: ref("MenuItem"), name: str, price: num, quantity: num, options: String }],
  customer: { name: str, phone: str, notes: String, address: String },
  type: { ...str, enum: ["takeaway", "delivery"] },
  deliveryFee: num,
  total: num,
  status: { type: String, default: "received" },
}, { timestamps: true }));
