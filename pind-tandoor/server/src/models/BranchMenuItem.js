import { Schema, model } from "mongoose";
import { num, ref } from "./fields.js";

const schema = new Schema({
  branchId: ref("Branch"), menuItemId: ref("MenuItem"),
  price: num, available: { type: Boolean, default: true },
});
schema.index({ branchId: 1, menuItemId: 1 }, { unique: true });
export const BranchMenuItem = model("BranchMenuItem", schema);
