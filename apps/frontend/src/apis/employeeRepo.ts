import type {
  CreateEmployeeResult,
  Department
} from "../components/landing/Employee";

// The address of the back-end API.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

// Get all departments, each one with its employees inside it
export async function fetchDepartments(): Promise<Department[]> {
  const response = await fetch(`${API_BASE_URL}/api/departments`);

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return (await response.json()) as Department[];
}

// Ask the back-end to add an employee to one department.
// The back-end checks the data. If it says no (400), we turn its
// messages into the same result the form already knows how to show.
export async function createEmployee(
  departmentId: string,
  firstName: string,
  lastName: string,
  token: string
): Promise<CreateEmployeeResult> {
  const response = await fetch(`${API_BASE_URL}/api/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      first: firstName,
      last: lastName,
      departmentId
    })
  });

  if (response.status === 400) {
    const body = await response.json();
    const fieldErrors = body.details?.fieldErrors ?? {};

    return {
      isValid: false,
      firstNameErrors: fieldErrors.first ?? [],
      departmentErrors: fieldErrors.departmentId ?? []
    };
  }

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return { isValid: true, firstNameErrors: [], departmentErrors: [] };
}

// Ask the back-end to delete one employee. Only admins are allowed.
export async function deleteEmployee(id: string, token: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/employees/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });

  // 404 means it was already deleted, so there is nothing left to do.
  if (!response.ok && response.status !== 404) {
    throw new Error(`API error: ${response.status}`);
  }
}
