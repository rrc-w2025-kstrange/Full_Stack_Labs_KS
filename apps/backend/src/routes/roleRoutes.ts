import { Router } from "express";
import { roleController } from "../controllers/roleController";
import { requireAdmin } from "../middleware/requireAdmin";
import { validateId } from "../validations/idValidation";
import { requireUser } from "../middleware/requireUser";
import { validateRoleBody } from "../validations/roleValidation";

export const roleRoutes = Router();

roleRoutes.get("/", roleController.getAll);

roleRoutes.post("/", requireUser, validateRoleBody, roleController.add);

roleRoutes.delete("/:id", requireAdmin, validateId, roleController.remove);
