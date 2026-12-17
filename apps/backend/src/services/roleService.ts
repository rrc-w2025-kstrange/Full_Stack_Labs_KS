import { roleRepository } from "../repositories/roleRepository";
import type { CreateRoleInput } from "../types/Role";

export const roleService = {
  getAll() {
    return roleRepository.getAll();
  },

  // Returns the new role, or null if someone already holds that title.
  async add(input: CreateRoleInput) {
    const existing = await roleRepository.getByTitle(input.role);

    if (existing) {
      return null;
    }

    return roleRepository.add(input);
  },

  remove(id: string) {
    return roleRepository.remove(id);
  }
};
