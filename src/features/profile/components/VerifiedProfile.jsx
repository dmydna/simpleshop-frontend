import PageLoading from "@/features/fallback/pages/PageLoading";
import { useAsync } from "@/hooks/useAsync";
import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import PageError from "@/features/fallback/pages/PageError";
import { userService } from "@/features/user/service/userService";
import RouteLayout from "@/components/common/RouteLayout";


export default function VerifiedProfile({ children }) {
    const { data, loading, error, execute } = useAsync(userService.isVerifiedProfile);
    const navigate = useNavigate()

    useEffect(() => {
        execute();
    }, [execute]);

    if (loading || data === undefined) {
        return <PageLoading />;
    }

    if(error?.code == "TOKEN_EXPIRED"){
         return <PageLoading />;
    }

    if(error){
        return <PageError error={error} handle={()=>navigate('/home')} />
    }

    if (!data?.verified == false) {
        return <Navigate to={`/complete-registration?source=${window.location.pathname}`} />;
    }
    return  <RouteLayout>{children}</RouteLayout>

}
