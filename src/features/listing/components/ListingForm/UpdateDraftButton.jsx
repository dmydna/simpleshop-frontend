import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParams } from "@/hooks/useUrlParams";
import { ListingDraftDTO } from "@/utils/schemas";
import { MODE } from "@/utils/urlConstants";


export default function UpdateDraftButton({update, handleAction, currentItem}){
	
	const validation = ListingDraftDTO;

    const { mode } = useUrlParams();

    const handle = async (data, selectedFile = null) => {
        await update(data.id, data, selectedFile)
    }

	return (
	    <ButtonCrud
            icon="bi-pencil"
            title="Save Changes"
            visible={ mode == MODE.EDIT && currentItem.status == "DRAFT" }
            handle={ () => handleAction(handle, validation) }
        />
	)
}