import * as RoleRepo from "../apis/roleRepo";
import type { Role } from "../components/organization/Role";

/**
 * A straightforward request to get all roles from the repository.
 */
export async function fetchRoles(): Promise<Role[]> {
  return RoleRepo.fetchRoles();
}