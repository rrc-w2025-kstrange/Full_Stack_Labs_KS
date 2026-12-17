import type { JSX } from "react";
import { Show } from "@clerk/react";
import { LoginPrompt } from "../common/auth/LoginPrompt";
import { RoleForm } from "./RoleForm";
import type { Role } from "./Role";
import { useIsAdmin } from "../../hooks/useIsAdmin";
import { useRoles } from "../../hooks/useRoles";

export function Organization() {
  const { roles, createRole, removeRole, error } = useRoles();
  const isAdmin = useIsAdmin();

  return (
    <main id="main-content">
      {error && <p role="alert">{error}</p>}
      <RoleList roles={roles} onRemove={isAdmin ? removeRole : undefined} />

      <Show when="signed-in">
        <RoleForm onAdd={createRole} />
      </Show>

      <Show when="signed-out">
        <LoginPrompt title="Add Role" />
      </Show>
    </main>
  );
}

function RoleList({
  roles,
  onRemove,
}: {
  roles: Role[];
  onRemove?: (id: string) => void;
}) {
  const roleListItems: JSX.Element[] = [];

  roles.forEach((role) => {
    roleListItems.push(<RoleListItem role={role} onRemove={onRemove} key={role.id} />);
  });

  return <ul>{roleListItems}</ul>;
}

function RoleListItem({
  role,
  onRemove,
}: {
  role: Role;
  onRemove?: (id: string) => void;
}) {
  return (
    <li data-id={role.id}>
      <span>{role.first} {role.last}</span>
      <span>{role.role}</span>
      {onRemove && <button onClick={() => onRemove(role.id)}>Delete</button>}
    </li>
  );
}

export default Organization;