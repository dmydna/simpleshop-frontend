import PageLoading from "@/features/fallback/pages/PageLoading.jsx";
import RouteLayout from "@common/RouteLayout.jsx";
import { Navigate } from "react-router-dom";
import { useProfile } from "../hooks/useProfile";


const REQUIRED_KEYS = ["firstName", "lastName", "email"];

const isProfileComplete = (profile) => {
    if (!profile || typeof profile !== "object") return false;

    return REQUIRED_KEYS.every((key) => {
        const value = profile[key];
        return typeof value === "string"
            ? value.trim().length > 0
            : value !== null && value !== undefined;
    });
};

export default function VerifiedProfile({ children }) {
    
    const { profile, loading } = useProfile();
   
    if (loading) {
        return <PageLoading message='Cargando sesion...' />;
    }
     
    if(isProfileComplete(profile)){
        return  <RouteLayout>{children}</RouteLayout>
    }

    return <Navigate to={`/complete-registration?source=${window.location.pathname}`} />;
}
