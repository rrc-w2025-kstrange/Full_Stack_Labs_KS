import * as RoleRepo from "../apis/roleRepo";
import type {
  Role,
  CreateRoleInput,
  CreateRoleResult
} from "../components/organization/Role";

/**
 * A straightforward request to get all roles from the repository.
 */
export async function fetchRoles(): Promise<Role[]> {
  return RoleRepo.fetchRoles();
}

/**
 * A request to create a role. The back-end does the validating.
 */
export async function createRole(
  input: CreateRoleInput,
  token: string
): Promise<CreateRoleResult> {
  return RoleRepo.createRole(input, token);
}
