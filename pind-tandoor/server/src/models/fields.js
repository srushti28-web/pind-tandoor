import { Schema } from "mongoose";

export const str = { type: String, required: true };
export const num = { type: Number, required: true, min: 0 };
export const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });
