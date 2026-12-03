import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParamsLegacy } from "@/hooks/useUrlParamsLegacy";
import { CRUD } from "@/utils/enums";
import { ListingDTO } from "@/utils/schemas";


export default function UpdateButton({update, handleAction}){
	
	const validation = ListingDTO;

    const { editMode } = useUrlParamsLegacy();

    const handle = async (data) => {
        await update(data.id, data)
    }

	return (
	    <ButtonCrud
            icon="bi-pencil"
            title="Save Changes"
            visible={ editMode }
            handle={ () => handleAction(handle, validation) }
        />
	)
}