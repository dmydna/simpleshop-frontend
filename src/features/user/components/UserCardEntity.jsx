import CardEntity from "@/components/common/CardEntity";
import { useMemo, useEffect } from "react";
import { URL_USER_LIST } from "@/utils/links";
import { statsService } from "@/features/stats/services/statsService";
import StatusBadge from "@/components/common/StatusBadge"
import { useAsync } from "@/hooks/useAsync";
import { userService }  from "@/features/user/service/userService";
import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";

export default function UserCardEntity(){
	

	const { id, mode, tableVersion } = useUrlParams()
    const stats_config = {field: "status", entity: "users"};

    // FIXME:  no esta implementado en API ni Frontend -> userService.getStatus
    const getstatus = useAsync(userService.getStatus); 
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
        const entity = "User"
        if(mode) return `${MODE[mode.toUpperCase()]} ${entity}`
        if(!id) return `${entity} List`
        if(id) return `Selected ${entity}`
        return `${entity}`
    },[id, mode])


	return (
        <CardEntity
            activeBack={mode}
            to={URL_USER_LIST}
            title={title}
            ico={"bi-person"}
            description={description}
            variant={"danger"}
        >
            {id &&
            <div style={{scale: '.9', marginLeft: '-2px'}} className="d-inline-block">
        	   <StatusBadge status={getstatus?.data?.status} />
            </div>}
        </CardEntity>
	)
}
