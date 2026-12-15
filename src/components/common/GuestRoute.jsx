import { useAuthContext } from "@/features/auth/contexts/AuthContext.jsx";
import PageLoading from "@/features/fallback/pages/PageLoading.jsx";
import RouteLayout from "@common/RouteLayout.jsx";

import { Navigate } from "react-router-dom";

export default function GuestRoute({ children }) {
    
    const { isAuth, loading } = useAuthContext();
   
    window.scrollTo({ top: 0, behavior: 'instant'});

    if (loading) {
        return <PageLoading message='Cargando sesion...' />;
    }
      
    if(!isAuth){
        return  <RouteLayout>{children}</RouteLayout>
    }

    return <Navigate to="/user"/>;
}
