import React, { createContext, useContext, useMemo, useState } from "react";

export type Role = "CLIENT" | "PROVIDER";

type AuthState = {
  isAuthenticated: boolean;
  role: Role | null;
  token: string | null;
};

type AuthContextType = AuthState & {
  signIn: (role: Role) => void; // MVP: fake login por role
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<Role | null>(null);

  const value = useMemo(() => {
    const isAuthenticated = !!token;

    return {
      isAuthenticated,
      role,
      token,
      signIn: (r: Role) => {
        setRole(r);
        setToken("fake-token");
      },
      signOut: () => {
        setRole(null);
        setToken(null);
      },
    };
  }, [token, role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
