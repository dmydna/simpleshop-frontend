import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParams } from "@/hooks/useUrlParams";
import { ProductDTO } from "@/utils/schemas";
import { MODE } from "@/utils/urlConstants";



export default function CreateButton({create, handleAction}){
	

	const validation = ProductDTO;

    const { mode } = useUrlParams();

    const handle = async (data) => {
        await create(data.id, data)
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