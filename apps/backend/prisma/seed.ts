import "dotenv/config";

import { readFileSync } from "node:fs";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Types for our original JSON data.
type SeedDepartment = {
  name: string;
  people: { first: string; last: string }[];
};

type SeedRole = {
  first: string;
  last: string;
  role: string;
};

// Load JSON files relative to this seed script.
function readJson<T>(filename: string): T {
  const path = new URL(`./data/${filename}`, import.meta.url);
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

const departments = readJson<SeedDepartment[]>("departments.json");
const roles = readJson<SeedRole[]>("roles.json");

// Use the same Prisma connection setup as our backend.
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // If anything fails, the database changes roll back.
  await prisma.$transaction(async (tx) => {
    // Delete employees first to respect the foreign key.
    await tx.employee.deleteMany();
    await tx.department.deleteMany();
    await tx.role.deleteMany();

    // The database creates new IDs, in the same order as the files.
    for (const department of departments) {
      const created = await tx.department.create({
        data: { name: department.name }
      });

      await tx.employee.createMany({
        data: department.people.map((person) => ({
          firstName: person.first,
          lastName: person.last,
          departmentId: created.id
        }))
      });
    }

    await tx.role.createMany({
      data: roles.map((role) => ({
        firstName: role.first,
        lastName: role.last,
        title: role.role
      }))
    });
  }, { timeout: 30000 });

  console.log(
    `Seeded ${departments.length} departments and ${roles.length} roles.`
  );
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
