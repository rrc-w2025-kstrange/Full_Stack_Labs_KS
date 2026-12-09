import { randomUUID } from "node:crypto";
import departmentsData from "../data/departments.json";
import type {
  Department,
  Employee,
  CreateEmployeeInput
} from "../types/Employee";

// Temporary "database": the JSON file copied into a variable.
// It only lives in memory, so it resets when the server restarts.
const departments: Department[] = departmentsData;

export const employeeRepository = {
  // Get all departments, each one with its employees inside it.
  async getAllDepartments(): Promise<Department[]> {
    return departments;
  },

  // Get one department by its id. Returns null if it does not exist.
  async getDepartmentById(id: string): Promise<Department | null> {
    return departments.find((department) => department.id === id) ?? null;
  },

  // Add an employee to a department and return the new employee.
  // Returns null if the department does not exist.
  async addEmployee(input: CreateEmployeeInput): Promise<Employee | null> {
    const department = departments.find(
      (d) => d.id === input.departmentId
    );

    if (!department) {
      return null;
    }

    const newEmployee: Employee = {
      id: randomUUID(),
      first: input.first,
      last: input.last
    };

    department.people.push(newEmployee);

    return newEmployee;
  }
};