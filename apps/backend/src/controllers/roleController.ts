import type { Request, Response } from "express";
import { roleService } from "../services/roleService";

export const roleController = {
  async getAll(_req: Request, res: Response) {
    const roles = await roleService.getAll();
    res.json(roles);
  }
};