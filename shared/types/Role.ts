export interface Role {
  id: string;
  first: string;
  last: string;
  role: string;
}

export interface CreateRoleInput {
  first: string;
  last: string;
  role: string;
}
