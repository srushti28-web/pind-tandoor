import { Router } from "express";
import { createOrder, getOrder } from "../controllers/orderController.js";
import { orderLimit } from "../middleware/rateLimit.js";
import { validateBody } from "../middleware/validate.js";
import { orderInput } from "../validators/schemas.js";

export const orderRoutes = Router();
orderRoutes.post("/", orderLimit, validateBody(orderInput), createOrder);
orderRoutes.get("/:reference", getOrder);
