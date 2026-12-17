import { employeeRepository } from "../repositories/employeeRepository";
import type { CreateEmployeeInput } from "../types/Employee";

export const employeeService = {
  getAllDepartments() {
    return employeeRepository.getAllDepartments();
  },

  // Returns the new employee, or null if the department does not exist.
  async add(input: CreateEmployeeInput) {
    const department = await employeeRepository.getDepartmentById(
      input.departmentId
    );

    if (!department) {
      return null;
    }

    return employeeRepository.addEmployee(input);
  },

  remove(id: string) {
    return employeeRepository.remove(id);
  }
};
