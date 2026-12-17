import type { Request, Response } from "express";
import type { CreateRoleInput } from "../types/Role";
import { roleService } from "../services/roleService";

export const roleController = {
  async getAll(_req: Request, res: Response) {
    const roles = await roleService.getAll();
    res.json(roles);
  },

  async add(req: Request, res: Response) {
    // Body has already passed validation middleware
    const role = await roleService.add(req.body as CreateRoleInput);

    if (!role) {
      res.status(400).json({
        error: "Invalid role",
        details: {
          formErrors: [],
          fieldErrors: { role: ["That role is already filled."] }
        }
      });
      return;
    }

    res.status(201).json(role);
  },

  async remove(req: Request, res: Response) {
    const removed = await roleService.remove(String(req.params.id));

    if (!removed) {
      res.status(404).json({ error: "Role not found" });
      return;
    }

    res.sendStatus(204);
  }
};
