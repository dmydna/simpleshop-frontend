import CardEntity from "@/components/common/CardEntity";
import { URL_USER_LIST } from "@/utils/links";
import StatusBadge from "@/components/common/StatusBadge"
import { userService }  from "@/features/user/service/userService";
import { useUrlParams } from "@/hooks/useUrlParams";
import { useCardEntity } from "@/hooks/useCardEntity";
import CopyButton from "@/components/common/CopyButton";

export default function UserCardEntity(){
	
	const { id, mode } = useUrlParams()
    const {title, description, status, iconState} = useCardEntity("user", userService)

	return (
        <CardEntity
            activeBack={mode}
            title={title}
            ico={iconState || "bi-person"}
            description={description}
            variant={"danger"}
        >
            {id &&
               <>
                  <StatusBadge className="me" style={{ marginLeft: '-2px'}}  status={status} />
                  <CopyButton className={"p-0 d-inline"} value={id} end/>
               </>
            }
        </CardEntity>
	)
}
