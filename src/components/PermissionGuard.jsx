import { useAuth } from "../contexts/AuthContext";

// Usage: <PermissionGuard module="members" action="create">...</PermissionGuard>
export default function PermissionGuard({ module, action, children }) {
  const { hasPermission } = useAuth();
  return hasPermission(module, action) ? children : null;
}