import { Router } from "express";
import { getBranches, getBranchMenu } from "../controllers/branchController.js";

export const branchRoutes = Router();
branchRoutes.get("/", getBranches);
branchRoutes.get("/:id/menu", getBranchMenu);
