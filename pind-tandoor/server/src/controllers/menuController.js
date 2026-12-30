import { MenuItem } from "../models/MenuItem.js";

export const getMenu = async (_req, res) => {
  const items = await MenuItem.find().sort({ category: 1, name: 1 }).lean();
  res.json(items.map((m) => ({ ...m, price: m.basePrice })));
};
