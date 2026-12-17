import { useUser } from "@clerk/react";

// Used to show admin buttons. The back-end does the real check.
export function useIsAdmin(): boolean {
  const { isLoaded, isSignedIn, user } = useUser();

  return (
    isLoaded &&
    isSignedIn === true &&
    user?.publicMetadata.role === "admin"
  );
}
