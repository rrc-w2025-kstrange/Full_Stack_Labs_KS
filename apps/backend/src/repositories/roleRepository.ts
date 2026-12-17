import { prisma } from "../db/prisma";
import type { Role } from "../types/Role";

export const roleRepository = {
  // Get all roles.
  async getAll(): Promise<Role[]> {
    const roles = await prisma.role.findMany({
      orderBy: { id: "asc" }
    });

    return roles.map((row) => ({
      id: String(row.id),
      first: row.firstName,
      last: row.lastName,
      role: row.title
    }));
  }
};
