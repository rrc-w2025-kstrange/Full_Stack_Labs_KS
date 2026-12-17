import { SignInButton } from "@clerk/react";

export function LoginPrompt({ title }: { title: string }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>You must be logged in to add an entry.</p>

      <SignInButton mode="modal">
        <button>Log In</button>
      </SignInButton>
    </section>
  );
}
