import type { JSX } from "react";
import { Show } from "@clerk/react";
import { LoginPrompt } from "../common/auth/LoginPrompt";
import type { Department, Employee } from "./Employee";
import { EmployeeForm } from "./EmployeeForm";
import { useIsAdmin } from "../../hooks/useIsAdmin";
import { useDepartments } from "../../hooks/useDepartments";

export function Landing() {
  const { departments, createEmployee, removeEmployee, error } =
    useDepartments();
  const isAdmin = useIsAdmin();
  // Only admins get a delete action.
  const onRemove = isAdmin ? removeEmployee : undefined;

  return (
    <main id="main-content">
      {error && <p role="alert">{error}</p>}
      <DepartmentList departments={departments} onRemove={onRemove} />

      <Show when="signed-in">
        <EmployeeForm departments={departments} onAdd={createEmployee} />
      </Show>

      <Show when="signed-out">
        <LoginPrompt title="Add Employee" />
      </Show>
    </main>
  );
}

function DepartmentList({
  departments,
  onRemove,
}: {
  departments: Department[];
  onRemove?: (id: string) => void;
}) {
  const departmentSections: JSX.Element[] = [];

  departments.forEach((department) => {
    departmentSections.push(
      <DepartmentSection
        department={department}
        onRemove={onRemove}
        key={department.id}
      />
    );
  });

  return <>{departmentSections}</>;
}

function DepartmentSection({
  department,
  onRemove,
}: {
  department: Department;
  onRemove?: (id: string) => void;
}) {
  return (
    <section id={department.id}>
      <h2>{department.name}</h2>
      <EmployeeList people={department.people} onRemove={onRemove} />
    </section>
  );
}

function EmployeeList({
  people,
  onRemove,
}: {
  people: Employee[];
  onRemove?: (id: string) => void;
}) {
  const employeeListItems: JSX.Element[] = [];

  people.forEach((person) => {
    employeeListItems.push(<EmployeeListItem person={person} onRemove={onRemove} key={person.id} />);
  });

  return <ul>{employeeListItems}</ul>;
}

function EmployeeListItem({
  person,
  onRemove,
}: {
  person: Employee;
  onRemove?: (id: string) => void;
}) {
  return (
    <li data-id={person.id}>
      {person.first} {person.last}
      {onRemove && (
        <button onClick={() => onRemove(person.id)}>Delete</button>
      )}
    </li>
  );
}

export default Landing;