import type { Request, Response } from "express";
import type { CreateEmployeeInput } from "../types/Employee";
import { employeeService } from "../services/employeeService";

export const employeeController = {
  async getAllDepartments(_req: Request, res: Response) {
    const departments = await employeeService.getAllDepartments();
    res.json(departments);
  },

  async add(req: Request, res: Response) {
    // Body has already passed validation middleware
    const employee = await employeeService.add(
      req.body as CreateEmployeeInput
    );

    if (!employee) {
      res.status(400).json({
        error: "Invalid employee",
        details: {
          formErrors: [],
          fieldErrors: { departmentId: ["Please select a department."] }
        }
      });
      return;
    }

    res.status(201).json(employee);
  },

  async remove(req: Request, res: Response) {
    const removed = await employeeService.remove(String(req.params.id));

    if (!removed) {
      res.status(404).json({ error: "Employee not found" });
      return;
    }

    res.sendStatus(204);
  }
};
