import rolesData from "../data/roles.json";
import type { Role } from "../types/Role";

// Temporary "database": the JSON file copied into a variable.
const roles: Role[] = rolesData;

export const roleRepository = {
  // Get all roles.
  async getAll(): Promise<Role[]> {
    return roles;
  }
};