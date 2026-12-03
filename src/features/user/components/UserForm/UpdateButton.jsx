import ButtonCrud from "@/components/common/ButtonCreate";
import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";



export default function UpdateButton({create, handleAction}){
	

	const validation = null;

    const { mode } = useUrlParams();

    const handle = async (data) => {
        await create(data.id, data)
    }

	return (
	    <ButtonCrud
            icon="bi-send"
            title="Save Changes"
            variant="dark"
            visible={ mode == MODE.EDIT }
            handle={ () =>  handleAction(handle, validation) }
        />
	)
}