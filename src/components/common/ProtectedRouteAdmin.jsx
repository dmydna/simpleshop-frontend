import { useAuthContext } from "@/features/auth/contexts/AuthContext.jsx";
import Page403Forbidden from "@/features/fallback/pages/Page403Forbidden.jsx";
import PageLoading from "@/features/fallback/pages/PageLoading.jsx";
import { useUrlParams } from "@/hooks/useUrlParams";
import RouteLayout from "@common/RouteLayout.jsx";

export default function ProtectedRouteAdmin({ children }) {
    const { isAuth, loading, isAdmin, sessionManager  } = useAuthContext();
    const {id} = useUrlParams()

    // Mientras se verifica el token en localStorage, mostramos un spinner o nada
    if (loading) {
        sessionManager()
        return <PageLoading message='Cargando sesion...' />
    }
    
    if(!id){
        window.scrollTo({ top: 0, behavior: 'instant'});
    }

    return isAuth && isAdmin ? 
    <RouteLayout>
        {children}
    </RouteLayout> : 
    <Page403Forbidden />;
}
