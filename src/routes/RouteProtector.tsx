import type { JSX } from "react";
import { useAppSelector } from "../core/state/CoreRedux";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: JSX.Element;
}

export function ProtectedAuth({ children }: ProtectedRouteProps) {
  const user = useAppSelector((state) => state.auth.user);
  console.log(user)
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}