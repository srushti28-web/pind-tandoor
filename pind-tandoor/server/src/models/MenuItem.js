import { Schema, model } from "mongoose";
import { str, num } from "./fields.js";

export const MenuItem = model("MenuItem", new Schema({
  name: str, description: str, category: str, image: String, featured: Boolean, spicy: Boolean, extras: [{ _id: false, name: str, price: num }],
  diet: { ...str, enum: ["veg", "non-veg"] }, basePrice: num,
}));
