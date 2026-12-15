import { useAuthContext } from "@/features/auth/contexts/AuthContext.jsx";
import PageLoading from "@/features/fallback/pages/PageLoading.jsx";
import { useUrlState } from "@/hooks/useUrlState";
import RouteLayout from "@common/RouteLayout.jsx";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    
    const { isAuth, loading, isExpiredSession } = useAuthContext();
    const { setSearchParams } = useUrlState();
   

    if (isExpiredSession()) {
        // setSearchParams(prev => ({...prev, modal: 'expiredsession'}))
        return <RouteLayout>{children}</RouteLayout>;
    }

    if (loading) {
        return <PageLoading message='Cargando sesion...' />;
    }
     
    if(isAuth){
        return  <RouteLayout>{children}</RouteLayout>
    }

    return <Navigate to="/login"/>;
}
