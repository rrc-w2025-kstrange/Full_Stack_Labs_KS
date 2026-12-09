import { roleRepository } from "../repositories/roleRepository";

export const roleService = {
  getAll() {
    return roleRepository.getAll();
  }
};