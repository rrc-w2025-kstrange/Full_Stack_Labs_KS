import type { JSX } from "react";
import { Show } from "@clerk/react";
import { LoginPrompt } from "../common/auth/LoginPrompt";
import { RoleForm } from "./RoleForm";
import type { Role } from "./Role";
import { useRoles } from "../../hooks/useRoles";

export function Organization() {
  const { roles, createRole } = useRoles();

  return (
    <main id="main-content">
      <RoleList roles={roles} />

      <Show when="signed-in">
        <RoleForm onAdd={createRole} />
      </Show>

      <Show when="signed-out">
        <LoginPrompt title="Add Role" />
      </Show>
    </main>
  );
}

function RoleList({ roles }: { roles: Role[] }) {
  const roleListItems: JSX.Element[] = [];

  roles.forEach((role) => {
    roleListItems.push(<RoleListItem role={role} key={role.id} />);
  });

  return <ul>{roleListItems}</ul>;
}

function RoleListItem({ role }: { role: Role }) {
  return (
    <li data-id={role.id}>
      <span>{role.first} {role.last}</span>
      <span>{role.role}</span>
    </li>
  );
}

export default Organization;