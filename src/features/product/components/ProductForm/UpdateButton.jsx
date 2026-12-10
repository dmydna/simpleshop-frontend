import ButtonSoft from "@/components/common/ButtonSoft";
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
        <>
            {mode == MODE.EDIT && 
                <div style={{ width: '200px' }} className="m-2">
                    <ButtonSoft onClick={() => handleAction(handle, validation)}>
                        <i className="bi-floppy" />
                        <span className="mx-3">Save Changes</span>
                    </ButtonSoft>
                </div>    
            }
        </>
	)
}