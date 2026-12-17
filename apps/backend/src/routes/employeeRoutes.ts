import { Router } from "express";
import { employeeController } from "../controllers/employeeController";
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