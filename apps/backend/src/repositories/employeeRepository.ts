import { prisma } from "../db/prisma";
import type {
  Department,
  Employee,
  CreateEmployeeInput
} from "../types/Employee";

// Represents a Prisma employee record.
type DbEmployee = {
  id: number;
  firstName: string;
  lastName: string;
};

// Represents a Prisma department record with its employees.
type DbDepartment = {
  id: number;
  name: string;
  people: DbEmployee[];
};

// Convert database records into our shared application types.
function toEmployee(row: DbEmployee): Employee {
  return {
    id: String(row.id),
    first: row.firstName,
    last: row.lastName
  };
}

function toDepartment(row: DbDepartment): Department {
  return {
    id: String(row.id),
    name: row.name,
    people: row.people.map(toEmployee)
  };
}

const withPeople = {
  people: { orderBy: { id: "asc" } }
} as const;

export const employeeRepository = {
  // Get all departments, each one with its employees inside it.
  async getAllDepartments(): Promise<Department[]> {
    const departments = await prisma.department.findMany({
      orderBy: { id: "asc" },
      include: withPeople
    });

    return departments.map(toDepartment);
  },

  // Get one department by its id. Returns null if it does not exist.
  async getDepartmentById(id: string): Promise<Department | null> {
    const department = await prisma.department.findUnique({
      where: { id: Number(id) },
      include: withPeople
    });

    return department ? toDepartment(department) : null;
  },

  // Add an employee to a department and return the new employee.
  async addEmployee(input: CreateEmployeeInput): Promise<Employee> {
    const employee = await prisma.employee.create({
      data: {
        firstName: input.first,
        lastName: input.last,
        departmentId: Number(input.departmentId)
      }
    });

    return toEmployee(employee);
  },

  // Delete one record. Returns false if it does not exist.
  async remove(id: string): Promise<boolean> {
    const result = await prisma.employee.deleteMany({
      where: { id: Number(id) }
    });

    return result.count > 0;
  }
};
