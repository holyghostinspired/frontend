import React, { createContext, useContext, useEffect, useState } from "react";
import { fetcher } from "../utils/fetcher";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get current user & permissions via /api/auth/me
    async function init() {
      setLoading(true);
      try {
        const me = await fetcher("/api/auth/me");
        setUser(me);
        // Fetch roles/permissions if logged in
        if (me?.tenant_id) {
          const perm = await fetcher("/api/permissions");
          setPermissions(perm);
          // get roles of current user
          const rolesRes = await fetcher("/api/roles");
          setRoles(
            rolesRes.filter((r) =>
              (me.roles || []).some((ur) => ur.role === r.name)
            )
          );
        }
      } catch {
        setUser(null);
        setPermissions([]);
        setRoles([]);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const login = async (email, password) => {
    await fetcher("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    // Re-init context
    window.location.reload();
  };

  const logout = async () => {
    await fetcher("/api/auth/logout", { method: "POST" });
    window.location.reload();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        roles,
        permissions,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
        hasRole: (role) => !!roles.find((r) => r.name === role),
        hasPermission: (module, action) =>
          !!permissions.find((p) => p.module === module && p.action === action),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  return useContext(AuthContext);
}