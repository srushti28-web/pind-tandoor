import rateLimit from "express-rate-limit";

export const orderLimit = rateLimit({
  windowMs: 10 * 60_000, limit: 10,
  message: { error: "Too many orders. Try again in a few minutes." },
});
