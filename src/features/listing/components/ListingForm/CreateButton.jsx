import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";
import { ListingDTO } from "@/utils/schemas";
import { Button } from "react-bootstrap";



export default function CreateButton({create, handleAction}){
	

	const validation = ListingDTO;

    const { mode } = useUrlParams();

    const handle = async (data, selectedFile = null) => {
        await create(data, selectedFile)
    }

	return (

        <>
            {mode == MODE.CREATE && 
                <div style={{ width: '200px' }} className="m-2">
                    <Button  className="w-100" variant={"primary"} onClick={() => handleAction(handle, validation)}>
                        <i className="bi-sticky" />
                        <span className="mx-3">Create New</span>
                    </Button>
                </div>    
            }
        </>

	)
}