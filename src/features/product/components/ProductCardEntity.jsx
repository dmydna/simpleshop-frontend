import CardEntity from "@/components/common/CardEntity";
import { useMemo, useEffect } from "react";
import { URL_PRODUCT_LIST } from "@/utils/links";
import { statsService } from "@/features/stats/services/statsService";
import StatusPill from "@common/StatusPill"
import { useAsync } from "@/hooks/useAsync";
import { productService } from "@features/product/services/productService";
import { useUrlParams } from "@/hooks/useUrlParams";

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


	return (
        <CardEntity
            activeBack={mode}
            to={URL_PRODUCT_LIST}
            title={id ? "Product": "Product List"}
            ico={"bi-box-seam"}
            description={description}
            variant={"success"}
        >
            {id &&
            <div style={{scale: '.9'}} className="d-inline-block mx-2">
        	   <StatusPill status={getstatus?.data?.status} />
            </div>}
        </CardEntity>
	)
}
