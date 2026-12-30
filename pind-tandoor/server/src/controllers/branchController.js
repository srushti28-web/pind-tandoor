import { Branch } from "../models/Branch.js";
import { MenuItem } from "../models/MenuItem.js";
import { BranchMenuItem } from "../models/BranchMenuItem.js";
import { id } from "../validators/schemas.js";
import { HttpError } from "../utils/HttpError.js";

export const getBranches = async (_req, res) => {
  res.json(await Branch.find({ active: true }).sort({ name: 1 }));
};

export const getBranchMenu = async (req, res) => {
  const branchId = id.parse(req.params.id);
  if (!(await Branch.exists({ _id: branchId, active: true }))) throw new HttpError(404, "Branch not found");
  const [items, links] = await Promise.all([
    MenuItem.find().sort({ category: 1, name: 1 }).lean(),
    BranchMenuItem.find({ branchId }).lean(),
  ]);
  const byId = new Map(links.map((l) => [String(l.menuItemId), l]));
  res.json(items.map((m) => {
    const l = byId.get(String(m._id));
    return { ...m, price: l?.price ?? m.basePrice, available: l?.available ?? false };
  }));
};
