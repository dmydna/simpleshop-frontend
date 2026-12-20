import CardEntity from "@/components/common/CardEntity";
import { URL_PRODUCT_LIST } from "@/utils/links";
import StatusBadge from "@/components/common/StatusBadge"
import { productService } from "@features/product/services/productService";
import { useUrlParams } from "@/hooks/useUrlParams";
import { useCardEntity } from "@/hooks/useCardEntity";
import CopyButton from "@/components/common/CopyButton";

export default function ProductCardEntity() {
	

    const { id, mode } = useUrlParams()
    const { title, description, status, iconState } = useCardEntity("product", productService)

    return (
        <CardEntity
            activeBack={mode}
            title={title}
            ico={iconState || "bi-box-seam"}
            description={description}
            variant={"success"}
        >
            {id &&
                <>
                    <StatusBadge className="me" style={{ marginLeft: '-2px' }} status={status} />
                    <CopyButton className={"p-0 d-inline"} value={id} end />
                </>
            }
        </CardEntity>
    )
}
