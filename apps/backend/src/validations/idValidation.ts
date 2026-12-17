import type { RequestHandler } from "express";

// Ids are positive whole numbers.
export const validateId: RequestHandler = (req, res, next) => {
  if (!/^[1-9]\d{0,8}$/.test(String(req.params.id))) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  next();
};
