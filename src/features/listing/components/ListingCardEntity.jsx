import CardEntity from "@/components/common/CardEntity";
import { URL_LISTING_LIST } from "@/utils/links";
import StatusBadge from "@/components/common/StatusBadge"
import { useUrlParams } from "@/hooks/useUrlParams";
import { useUrlState } from "@/hooks/useUrlState";
import { useCardEntity } from "@/hooks/useCardEntity";
import { productService } from "@/features/product/services/productService";
import CopyButton from "@/components/common/CopyButton";

export default function ListingCardEntity(){
	
	const { id, mode } = useUrlParams()
    const {setSearchParams} = useUrlState()
    const {title, description, status, iconState} = useCardEntity("listing", productService)

	return (
        <CardEntity
            activeBack={mode}
            title={title}
            ico={iconState || "bi-sticky"}
            description={description}
            variant={"primary"}
        >  
            {id &&
               <>
                  <StatusBadge className="me" style={{ marginLeft: '-2px'}}  status={status} />
                  <CopyButton className={"p-0 d-inline"} value={id} end/>
               </>
            }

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
