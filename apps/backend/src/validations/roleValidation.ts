import type { RequestHandler } from "express";
import { z } from "zod";

const createRoleSchema = z
  .object({
    first: z
      .string()
      .trim()
      .min(3, "First name must be at least 3 characters."),
    last: z.string().trim(),
    role: z.string().trim().min(1, "Please enter a role.")
  })
  .strict();

export const validateRoleBody: RequestHandler = (req, res, next) => {
  const result = createRoleSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: "Invalid role",
      details: z.flattenError(result.error)
    });
    return;
  }

  req.body = result.data;
  next();
};
