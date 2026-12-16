import { useAuthContext } from "@/features/auth/contexts/AuthContext.jsx";
import PageLoading from "@/features/fallback/pages/PageLoading.jsx";
import RouteLayout from "@common/RouteLayout.jsx";

import { Navigate, useLocation } from "react-router-dom";


function resolveSourceRedirect(state) {
  const rawSource = state?.source ?? state?.from;

  if (!rawSource) {
    return "/user";
  }

  if (typeof rawSource === "string") {
    if (!rawSource.startsWith("/") || rawSource === "/login" || rawSource === "/loading") {
      return "/user";
    }
    return rawSource;
  }

  if (typeof rawSource === "object") {
    const pathname = rawSource.pathname || "/user";
    const search = rawSource.search || "";
    if (pathname === "/login" || pathname === "/loading") {
      return "/user";
    }
    return `${pathname}${search}`;
  }

  return "/user";
}


export default function GuestRoute({ children }) {
    
  const { isAuth, loading } = useAuthContext();
  const location = useLocation();

  window.scrollTo({ top: 0, behavior: "instant" });

  if (loading) {
    return <PageLoading message="Cargando sesion..." />;
  }

  if (!isAuth) {
    return <RouteLayout>{children}</RouteLayout>;
  }

  const redirectTo = resolveSourceRedirect(location.state);
  return <Navigate to={redirectTo} replace />;
}