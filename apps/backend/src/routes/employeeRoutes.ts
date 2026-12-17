import { Router } from "express";
import { employeeController } from "../controllers/employeeController";
import { requireAdmin } from "../middleware/requireAdmin";
import { validateId } from "../validations/idValidation";
import { requireUser } from "../middleware/requireUser";
import { validateEmployeeBody } from "../validations/employeeValidation";

export const employeeRoutes = Router();

employeeRoutes.get("/departments", employeeController.getAllDepartments);

employeeRoutes.post(
  "/employees",
  requireUser,
  validateEmployeeBody,
  employeeController.add
);

employeeRoutes.delete("/employees/:id", requireAdmin, validateId, employeeController.remove);
