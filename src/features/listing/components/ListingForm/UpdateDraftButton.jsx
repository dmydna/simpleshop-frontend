import { useUrlParams } from "@/hooks/useUrlParams";
import { ListingDraftDTO } from "@/utils/schemas";
import { MODE } from "@/utils/urlConstants";


export default function UpdateDraftButton({update, handleAction, currentItem}){
	
	const validation = ListingDraftDTO;

    const { mode } = useUrlParams();

    const handle = async (data, selectedFile = null) => {
        await update(data.id, data, selectedFile)
    }

	return (
        <>
            {mode == MODE.EDIT && currentItem.status == "DRAFT"  && 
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