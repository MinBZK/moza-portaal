"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";

const LogoutButton = ({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) => {
  const router = useRouter();

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        // An API route that clears the cookies, not a page: a full navigation.
        router.push("/api/persona-logout");
      }}
    >
      {children}
    </button>
  );
};

export default LogoutButton;
