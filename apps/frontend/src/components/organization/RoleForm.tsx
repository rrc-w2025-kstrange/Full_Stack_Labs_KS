import { useFormInput } from "../../hooks/useFormInput";
import type { CreateRoleInput, CreateRoleResult } from "./Role";

export function RoleForm({
  onAdd,
}: {
  onAdd: (input: CreateRoleInput) => Promise<CreateRoleResult>;
}) {
  const firstName = useFormInput();
  const lastName = useFormInput();
  const role = useFormInput();

  const handleRoleSubmit = async () => {
    const result = await onAdd({
      first: firstName.value,
      last: lastName.value,
      role: role.value,
    });

    firstName.validate(() => result.firstNameErrors);
    role.validate(() => result.roleErrors);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleRoleSubmit();
      }}
    >
      <h2>Add Role</h2>
      <input
        type="text"
        placeholder="First name"
        value={firstName.value}
        onChange={(e) => firstName.setValue(e.target.value)}
      />
      {firstName.messages.map((message, index) => (
        <p key={index}>{message}</p>
      ))}
      <input
        type="text"
        placeholder="Last name"
        value={lastName.value}
        onChange={(e) => lastName.setValue(e.target.value)}
      />
      <input
        type="text"
        placeholder="Role"
        value={role.value}
        onChange={(e) => role.setValue(e.target.value)}
      />
      {role.messages.map((message, index) => (
        <p key={index}>{message}</p>
      ))}
      <button type="submit">Add Role</button>
    </form>
  );
}
