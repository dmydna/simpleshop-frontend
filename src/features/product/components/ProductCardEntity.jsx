import CardEntity from "@/components/common/CardEntity";
import { useMemo, useEffect } from "react";
import { URL_PRODUCT_LIST } from "@/utils/links";
import { statsService } from "@/features/stats/services/statsService";
import StatusBadge from "@/components/common/StatusBadge"
import { useAsync } from "@/hooks/useAsync";
import { productService } from "@features/product/services/productService";
import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";

export default function ProductCardEntity(){
	

	const { id, mode, tableVersion } = useUrlParams()
    const stats_config = {field: "status", entity: "products"};

    // FIXME:  no esta implementado en API ni Frontend -> productService.getStatus
    const getstatus = useAsync(productService.getStatus); 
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
            const { name, count } = getstats.data[0];
            return `${count} (${name.toLowerCase()})`
        }
        return "";

    }, [id, getstats])

    const title = useMemo(()=>{
        const entity = "Product"
        if(mode) return `${MODE[mode.toUpperCase()]} ${entity}`
        if(!id) return `${entity} List`
        if(id) return `Selected ${entity}`
        return `${entity}`
    },[id, mode])

	return (
        <CardEntity
            activeBack={mode}
            to={URL_PRODUCT_LIST}
            title={title}
            ico={"bi-box-seam"}
            description={description}
            variant={"success"}
        >
            {id &&
            <div style={{scale: '.9', marginLeft: '-2px'}} className="d-inline-block">
               <StatusBadge status={getstatus?.data?.status} />
            </div>}
        </CardEntity>
	)
}
