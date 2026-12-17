import * as EmployeeRepo from "../apis/employeeRepo";
import type { CreateEmployeeResult, Department } from "../components/landing/Employee";

/**
 * A straightforward request to get all departments from the repository.
 */
export async function fetchDepartments(): Promise<Department[]> {
  return EmployeeRepo.fetchDepartments();
}

/**
 * A straightforward request to create an employee. The back-end does the
 * validating, and the repository hands back what the back-end decided.
 */
export async function createEmployee(
  firstName: string,
  lastName: string,
  departmentId: string,
  token: string
): Promise<CreateEmployeeResult> {
  return EmployeeRepo.createEmployee(
    departmentId,
    firstName.trim(),
    lastName.trim(),
    token
  );
}

/**
 * A request to delete one employee.
 */
export async function deleteEmployee(id: string, token: string): Promise<void> {
  return EmployeeRepo.deleteEmployee(id, token);
}
