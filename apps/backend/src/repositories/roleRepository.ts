import { prisma } from "../db/prisma";
import type { Role, CreateRoleInput } from "../types/Role";

// Represents a Prisma role record.
type DbRole = {
  id: number;
  firstName: string;
  lastName: string;
  title: string;
};

// Convert a database record into our shared application type.
function toRole(row: DbRole): Role {
  return {
    id: String(row.id),
    first: row.firstName,
    last: row.lastName,
    role: row.title
  };
}

export const roleRepository = {
  // Get all roles.
  async getAll(): Promise<Role[]> {
    const roles = await prisma.role.findMany({
      orderBy: { id: "asc" }
    });

    return roles.map(toRole);
  },

  // Get one role by its title, ignoring capitals. Returns null if none.
  async getByTitle(title: string): Promise<Role | null> {
    const role = await prisma.role.findFirst({
      where: { title: { equals: title, mode: "insensitive" } }
    });

    return role ? toRole(role) : null;
  },

  // Add a role and return it.
  async add(input: CreateRoleInput): Promise<Role> {
    const role = await prisma.role.create({
      data: {
        firstName: input.first,
        lastName: input.last,
        title: input.role
      }
    });

    return toRole(role);
  },

  // Delete one record. Returns false if it does not exist.
  async remove(id: string): Promise<boolean> {
    const result = await prisma.role.deleteMany({
      where: { id: Number(id) }
    });

    return result.count > 0;
  }
};
