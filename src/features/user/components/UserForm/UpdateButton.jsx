import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";
import { Button } from "react-bootstrap";



export default function UpdateButton({create, handleAction}){
	

	const validation = null;

    const { mode } = useUrlParams();

    const handle = async (data) => {
        await create(data.id, data)
    }

	return (
        <>
            { mode == MODE.EDIT &&
                <div style={{ width: '200px' }} className="m-2">
                    <Button variant="primary" onClick={() => handleAction(handle, validation)}>
                        <i className="bi-floppy" />
                        <span className="mx-3">Save Changes</span>
                    </Button>
                </div>    
            }
        </>
	)
}