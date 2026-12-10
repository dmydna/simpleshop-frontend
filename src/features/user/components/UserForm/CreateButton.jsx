import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/urlConstants";



export default function CreateButton({create, handleAction}){
	

	const validation = null;

    const { mode } = useUrlParams();

    const handle = async (data) => {
        await create(data.id, data)
    }

	return (
        <>
            { mode == MODE.CREATE &&
                <div style={{ width: '200px' }} className="m-2">
                    <ButtonSoft onClick={() => handleAction(handle, validation)}>
                        <i className="bi-sticky" />
                        <span className="mx-3">Create New</span>
                    </ButtonSoft>
                </div>    
            }
        </>


	)
}