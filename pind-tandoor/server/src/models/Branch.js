import { Schema, model } from "mongoose";
import { str } from "./fields.js";

export const Branch = model("Branch", new Schema({
  name: str, address: str, phone: str, hours: str, email: String, mapQuery: str, active: { type: Boolean, default: true },
}));
