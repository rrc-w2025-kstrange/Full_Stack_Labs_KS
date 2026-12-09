import { useEffect, useState } from "react";
import * as RoleService from "../services/roleService";
import type { Role } from "../components/organization/Role";

/**
 * This hook holds the list of roles as state. It gets them from the
 * service when the page first loads.
 */
export function useRoles() {
  const [roles, setRoles] = useState<Role[]>([]);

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

  return { roles };
}