import type { RequestHandler } from "express";
import { z } from "zod";

const createEmployeeSchema = z
  .object({
    first: z
      .string()
      .trim()
      .min(3, "First name must be at least 3 characters."),
    last: z.string().trim(),
    departmentId: z.string().min(1, "Please select a department.")
  })
  .strict();

export const validateEmployeeBody: RequestHandler = (req, res, next) => {
  const result = createEmployeeSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: "Invalid employee",
      details: z.flattenError(result.error)
    });
    return;
  }

  req.body = result.data;
  next();
};