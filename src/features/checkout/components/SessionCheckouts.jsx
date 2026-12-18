import PageLoading from "@/features/fallback/pages/PageLoading";
import { orderService } from "@/features/order/services/orderService";
import { useAsync } from "@/hooks/useAsync";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";


export default function SessionCheckouts({ children }) {
    const { data: latestOrder, loading, execute } = useAsync(orderService.getMyLatestOrder);

    useEffect(() => {
        execute();
    }, [execute]);

    // Si tu useAsync arranca con loading=false hasta que corre execute(),
    // cubrir también !latestOrder y sin error evita un flash de children
    if (loading || latestOrder === undefined) {
        return <PageLoading />;
    }

    if (latestOrder?.status === "PENDING" && latestOrder?.id != null) {
        return <Navigate 
            to={`/order/${latestOrder.id}?checkout=true`} 
            replace 
        />;
    }

    return <>{children}</>;
}