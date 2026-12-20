import CardEntity from "@/components/common/CardEntity";
import { useMemo, useEffect } from "react";
import { URL_LISTING_LIST } from "@/utils/links";
import { statsService } from "@/features/stats/services/statsService";
import StatusBadge from "@/components/common/StatusBadge"
import { useAsync } from "@/hooks/useAsync";
import { listingService } from "@features/listing/services/listingService";
import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";
import { useUrlState } from "@/hooks/useUrlState";

export default function ListingCardEntity(){
	

	const { id, mode, tableVersion } = useUrlParams()
    const { setSearchParams } = useUrlState()

    const stats_config = {field: "status", entity: "listings"};
    const getstatus = useAsync(listingService.getStatus);
    const getstats  = useAsync(statsService.getStatsByField)

    useEffect(() => {
        getstats.execute(stats_config)
        if (id) { 
            getstatus.execute(id) 
        }
        if (tableVersion) {  
            getstatus.execute(id);  
            getstats.execute(stats_config)
        }
    }, [id, tableVersion])


	const description = useMemo(() => {
        if (id) {  return `# ${id}`  }
        if (Array.isArray(getstats.data)) {
            const data = getstats.data[0];
            return `${data?.count || ''} 
            ${data?.name.toLowerCase() ? `(${data?.name.toLowerCase()})` : ''}`
        }
        return "";

    }, [id, getstats.data])


    const title = useMemo(()=>{
        const entity = "Listing"
        if(mode) return `${MODE[mode.toUpperCase()]} ${entity}`
        if(!id) return `${entity} List`
        if(id) return `Selected ${entity}`
        return `${entity}`
    },[id, mode])

	return (
        <CardEntity
            activeBack={mode}
            to={URL_LISTING_LIST}
            title={title}
            ico={"bi-sticky"}
            description={description}
            variant={"primary"}
        >  
            {id &&
               <StatusBadge className="me-2" style={{ marginLeft: '-2px'}}  status={getstatus?.data?.status} />}
             {mode &&
             <div 
                className="
                d-flex justify-content-center 
                align-items-center bg-hover 
                rounded-circle position-absolute 
                top-0 right-0 d-block d-md-none m-3 fs-5" 
                style={{height:40, width:40}}>   
             <i
                onClick={() => setSearchParams(prev => ({ ...prev, modal: "action" }))} 
                className="bi bi-gear">
             </i>
             </div>   }
        </CardEntity>
	)
}
