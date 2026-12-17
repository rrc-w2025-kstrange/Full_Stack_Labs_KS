export type {
  Role,
  CreateRoleInput
} from "../../../../../shared/types/Role";

export interface CreateRoleResult {
  isValid: boolean;
  firstNameErrors: string[];
  roleErrors: string[];
}
