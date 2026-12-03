import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParams } from "@/hooks/useUrlParams";
import { ListingDTO } from "@/utils/schemas";
import { MODE } from "@/utils/urlConstants";


export default function UpdateButton({update, handleAction}){
	
	const validation = ListingDTO;

    const { mode } = useUrlParams();

    const handle = async (data) => {
        await update(data.id, data)
    }

	return (
	    <ButtonCrud
            icon="bi-pencil"
            title="Save Changes"
            visible={ mode == MODE.EDIT }
            handle={ () => handleAction(handle, validation) }
        />
	)
}