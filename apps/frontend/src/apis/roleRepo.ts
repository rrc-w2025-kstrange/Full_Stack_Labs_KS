import type {
  Role,
  CreateRoleInput,
  CreateRoleResult
} from "../components/organization/Role";

// The address of the back-end API.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

// Get all roles
export async function fetchRoles(): Promise<Role[]> {
  const response = await fetch(`${API_BASE_URL}/api/roles`);

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return (await response.json()) as Role[];
}

// Ask the back-end to add a role. If it says no (400), we turn its
// messages into a result the form can show.
export async function createRole(
  input: CreateRoleInput,
  token: string
): Promise<CreateRoleResult> {
  const response = await fetch(`${API_BASE_URL}/api/roles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(input)
  });

  if (response.status === 400) {
    const body = await response.json();
    const fieldErrors = body.details?.fieldErrors ?? {};

    return {
      isValid: false,
      firstNameErrors: fieldErrors.first ?? [],
      roleErrors: fieldErrors.role ?? []
    };
  }

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return { isValid: true, firstNameErrors: [], roleErrors: [] };
}

// Ask the back-end to delete one role. Only admins are allowed.
export async function deleteRole(id: string, token: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/roles/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });

  // 404 means it was already deleted, so there is nothing left to do.
  if (!response.ok && response.status !== 404) {
    throw new Error(`API error: ${response.status}`);
  }
}
