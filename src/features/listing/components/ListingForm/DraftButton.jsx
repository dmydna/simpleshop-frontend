import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";
import { ListingDraftDTO } from "@/utils/schemas";



export default function DraftButton({create, handleAction}){
	
	const validation = ListingDraftDTO;

    const { mode } = useUrlParams();

    const handle = async (data, selectedFile = null) => {
        await create({ ...data, status: "DRAFT" }, selectedFile)
    }

	return (
	    <ButtonCrud
            icon="bi-plus"
            title="Draft"
            visible={mode == MODE.CREATE}
            handle={ () =>  handleAction(handle, validation) }
        />
	)
}