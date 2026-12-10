export type {
  Employee,
  Department
} from "../../../../../shared/types/Employee";

export interface CreateEmployeeResult {
  isValid: boolean;
  firstNameErrors: string[];
  departmentErrors: string[];
}