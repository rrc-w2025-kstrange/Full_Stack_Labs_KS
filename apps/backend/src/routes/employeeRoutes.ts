import { Router } from "express";
import { employeeController } from "../controllers/employeeController";
import { validateEmployeeBody } from "../validations/employeeValidation";

export const employeeRoutes = Router();

employeeRoutes.get("/departments", employeeController.getAllDepartments);

employeeRoutes.post(
  "/employees",
  validateEmployeeBody,
  employeeController.add
);