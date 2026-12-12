import { useAuthContext } from "@/features/auth/contexts/AuthContext.jsx";
import { authService } from "@/features/auth/services/authService";
import PageLoading from "@/features/fallback/pages/PageLoading.jsx";
import RouteLayout from "@common/RouteLayout.jsx";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    
    const { isAuth, auth, loading, sessionManager } = useAuthContext();
   
    useEffect(() => {
        if (!auth && loading) {
            sessionManager();
        }
    }, [auth, loading, sessionManager]);


    if (loading) {
        return <PageLoading message='Cargando sesion...' />;
    }
     
    if(isAuth){
        return  <RouteLayout>{children}</RouteLayout>
    }

    return <Navigate to="/login"/>;
}
