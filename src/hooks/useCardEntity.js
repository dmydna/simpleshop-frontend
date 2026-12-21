import { statsService } from "@/features/stats/services/statsService";
import { useEffect, useMemo } from "react"
import { useAsync } from "./useAsync";
import { useUrlParams } from "./useUrlParams";
import { MODE } from "@/utils/enums";

export const useCardEntity = (entity, service) => {
	
	const { id, source, mode, tableVersion } = useUrlParams()
    const stats_config = {field: "status", entity: `${entity}s`};

    const getstatus = useAsync(service.getStatus); 
    const getstats  = useAsync(statsService.getStatsByField);

    // actualizar status, stats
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

    const iconState = useMemo(()=>{
        if(source) return "bi-chevron-left"
        if(id) return "bi-check"
        return null;    
    },[id, source])

    const description = useMemo(() => {
        if (id) {  return " "  }
        if (!id && Array.isArray(getstats.data)) {
            const data = getstats.data[0];
            const count = data?.count || '';
            const name =  data?.name.toLowerCase();
            return `${count} ${name ? `(${name})` : ''}`
        }
        return "";

    }, [id, getstats.data])


    const title = useMemo(()=>{
        if(mode) return `${MODE[mode.toUpperCase()]} ${entity}`
        if(!id) return `${entity} List`
        if(id) return `Selected ${entity}`
        return `${entity}`
    },[id, mode])

	return({ title, description, status: getstatus?.data?.status, iconState })
}