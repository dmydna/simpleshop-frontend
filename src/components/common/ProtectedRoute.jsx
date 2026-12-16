import { useAuthContext } from "@/features/auth/contexts/AuthContext.jsx";
import PageLoading from "@/features/fallback/pages/PageLoading.jsx";
import RouteLayout from "@common/RouteLayout.jsx";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    
    const location = useLocation();
    const { isAuth, auth, loading, isExpiredSession } = useAuthContext();

    if(loading || auth === undefined){
        return <PageLoading message='Cargando sesion...' />;
    }

    if (isExpiredSession()) {
        // setSearchParams(prev => ({...prev, modal: 'expiredsession'}))
        return <RouteLayout>{children}</RouteLayout>;
    }
     
    if(isAuth){
        return  <RouteLayout>{children}</RouteLayout>
    }

    return <Navigate
        to="/login"
        state={{ source: location, from: location }}
        replace
    />
}
