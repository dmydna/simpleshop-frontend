import { formatDate } from "@utils/mappers";
import DataState from "@/components/common/DataState";
import Pagination from '@features/pagination/components/Pagination.jsx';
import { useEffect, useMemo } from "react";
import RemovableListItem from "@/components/common/RemovableListItem";
import { usePurchases } from "@f/profile/hooks/usePurchases";
import Header from "@/components/layout/Header";
import { useUrlParams } from "@/hooks/useUrlParams";
import PurchasesEmpty from "@/features/order/components/PurchasesEmpty";
import BadgeSoft from "@/components/common/BadgeSoft";



export default function MyPurchases() {

    // TODO: refactorizar para mostrar detalles (items de cada orden) en otra vista separada.

    const { loading, error, content, currentPage, setCurrentPage, 
        totalPages, refreshData } = usePurchases()

    // Lógica de paginación

    const { page } = useUrlParams()

    useEffect(() => {
        setCurrentPage(page || 0)
    }, [page])


    const buildDescription = (item) => {
        return `
            ${buildTime(item?.createdAt)} **
            order #${item?.orderId} ** 
            ${item?.quantity} x $${(item?.priceAtPurchase / item?.quantity).toFixed(2)}
            (${item?.discountPercentageAtPurchase && 
            `${item?.discountPercentageAtPurchase}%OFF`})
        `
    }

    const buildTime = ([year, month, day, hour, min]) => {
        return `${hour%12}:${min < 10 ? "0" + min : min} ${hour < 12 ? 'am' : 'pm'}`
    }


    // Separar items por fecha
    const dateChunck = useMemo(() => {
        const res = {};
        if (content && content?.length !== 0) {
            content.forEach(order => {
                if (!res[formatDate(order?.createdAt, false)]) {
                    res[formatDate(order?.createdAt, false)] = [order]
                } else {
                    res[formatDate(order?.createdAt, false)].push(order)
                }

            })            
        }
        return res;
    }, [content])


    return (
        <DataState
            data={content}
            loading={loading}
            error={error}
            onRetry={refreshData}
            emptyComponent={<PurchasesEmpty/>}
        >
            <>
                <Header
                    title="Mis compras"
                    subtitle="Puedes ver las ultimas compras realizadas"
                />
        
                {Object.entries(dateChunck)?.map(([date, orders]) =>
                    <div className="mb-2">
                        <span className="text-secondary border-bottom d-block w-100 pb-2 my-3">
                            <i className="bi-calendar me-2"></i>{date}
                        </span>
                        {orders.map((item, index) =>
                            <RemovableListItem
                                key={index} 
                                {...item}
                                toUrl={`/order/${item?.orderId}?source=${window.location.pathname}`}
                                title={item.name}
                                description={buildDescription(item)}
                                className={"mb-1 rounded"}
                            >
                                {!item?.rating && 
                                <BadgeSoft variant={"success"} 
                                    style={{fontSize:'.7rem'}} className="small d-inline-block mt-1 mb-0">
                                    <i className="bi bi-star me-1"/>
                                    sin calificar
                                </BadgeSoft>}
                            </RemovableListItem>
                        )}
                    </div>)}
         
                <Pagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPages={totalPages}
                />
            </>
        </DataState>    
    )
};
