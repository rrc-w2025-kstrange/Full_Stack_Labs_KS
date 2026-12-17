import { Router } from "express";
import { roleController } from "../controllers/roleController";
import { requireUser } from "../middleware/requireUser";
import { validateRoleBody } from "../validations/roleValidation";

export const roleRoutes = Router();

roleRoutes.get("/", roleController.getAll);

roleRoutes.post("/", requireUser, validateRoleBody, roleController.add);
