import { NavLink } from "react-router-dom";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";

export function Nav() {
  return (
    <nav>
      <NavLink to="/employees">Employees</NavLink>
      <NavLink to="/organization">Organization</NavLink>

      <Show when="signed-out">
        <SignInButton mode="modal">
          <button>Log In</button>
        </SignInButton>

        <SignUpButton mode="modal">
          <button>Register</button>
        </SignUpButton>
      </Show>

      <Show when="signed-in">
        {/* The user menu includes Sign out. */}
        <UserButton />
      </Show>
    </nav>
  );
}

export default Nav;