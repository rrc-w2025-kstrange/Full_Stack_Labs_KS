import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import * as RoleService from "../services/roleService";
import type { Role, CreateRoleInput } from "../components/organization/Role";

/**
 * This hook holds the list of roles as state. It gets them from the
 * service when the page first loads.
 */
export function useRoles() {
  const { getToken } = useAuth();
  const [roles, setRoles] = useState<Role[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadRoles() {
      const result = await RoleService.fetchRoles();

      if (!ignore) {
        setRoles(result);
      }
    }

    loadRoles();

    return () => {
      ignore = true;
    };
  }, []);

  async function createRole(input: CreateRoleInput) {
    const token = await getToken();

    if (!token) {
      throw new Error("You must be logged in.");
    }

    const result = await RoleService.createRole(input, token);

    // get the roles again so the new one shows up
    if (result.isValid) {
      setRoles(await RoleService.fetchRoles());
    }

    return result;
  }

  async function removeRole(id: string) {
    try {
      const token = await getToken();

      if (!token) {
        throw new Error("You must be logged in.");
      }

      await RoleService.deleteRole(id, token);
      setRoles(await RoleService.fetchRoles());
      setError("");
    } catch {
      setError("Unable to delete role.");
    }
  }

  return { roles, createRole, removeRole, error };
}