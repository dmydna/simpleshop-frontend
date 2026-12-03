import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParamsLegacy } from "@/hooks/useUrlParamsLegacy";
import { CRUD } from "@/utils/enums";
import { ProductDTO } from "@/utils/schemas";



export default function CreateButton({create, handleAction}){
	

	const validation = ProductDTO;

    const { createMode } = useUrlParamsLegacy();

    const handle = async (data) => {
        await create(data.id, data)
    }

	return (
	    <ButtonCrud
            icon="bi-send"
            title="Send"
            variant="dark"
            visible={ createMode }
            handle={ () =>  handleAction(handle, validation) }
        />
	)
}