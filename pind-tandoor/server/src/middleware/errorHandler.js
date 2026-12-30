import { ZodError } from "zod";
import { HttpError } from "../utils/HttpError.js";

export const notFound = () => { throw new HttpError(404, "Not found"); };

export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) return void res.status(400).json({ error: err.issues[0].message });
  if (err instanceof HttpError) return void res.status(err.status).json({ error: err.message });
  if (err.status && err.status < 500) return void res.status(err.status).json({ error: "Invalid request" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong on our side. Please try again." });
};
