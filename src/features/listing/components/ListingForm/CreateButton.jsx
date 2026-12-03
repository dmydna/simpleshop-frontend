import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";
import { ListingDTO } from "@/utils/schemas";



export default function CreateButton({create, handleAction}){
	

	const validation = ListingDTO;

    const { mode } = useUrlParams();

    const handle = async (data, selectedFile = null) => {
        await create(data, selectedFile)
    }

	return (
	    <ButtonCrud
            icon="bi-send"
            title="Send"
            variant="dark"
            visible={ mode == MODE.CREATE }
            handle={ () =>  handleAction(handle, validation) }
        />
	)
}