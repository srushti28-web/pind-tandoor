import { z } from "zod";

export const id = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");

export const orderInput = z.object({
  branchId: id,
  items: z.array(z.object({ menuItemId: id, quantity: z.number().int().min(1).max(20),
    spice: z.enum(["Mild", "Medium", "Hot"]).optional(), extras: z.array(z.string()).max(5).default([]) }))
    .min(1, "Your cart is empty").max(40),
  customer: z.object({
    name: z.string().trim().min(2, "Enter your name").max(60),
    phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a 10-digit mobile number"),
    address: z.string().trim().max(300).optional(),
    notes: z.string().trim().max(200).optional(),
  }),
  type: z.enum(["takeaway", "delivery"]),
  expectedTotal: z.number().int().positive(),
}).refine((o) => o.type !== "delivery" || (o.customer.address?.length ?? 0) >= 10, "Enter your full delivery address");
