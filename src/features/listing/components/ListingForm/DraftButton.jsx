import ButtonSoft from "@/components/common/ButtonSoft";
import { useUrlParams } from "@/hooks/useUrlParams";
import { MODE } from "@/utils/enums";
import { ListingDraftDTO } from "@/utils/schemas";



export default function DraftButton({create, handleAction}){
	
	const validation = ListingDraftDTO;

    const { mode } = useUrlParams();

    const handle = async (data, selectedFile = null) => {
        await create({ ...data, status: "DRAFT" }, selectedFile)
    }

	return (
        <>
            {mode == MODE.CREATE && 
                <div style={{ width: '200px' }} className="m-2">
                    <ButtonSoft onClick={() => handleAction(handle, validation)}>
                        <i className="bi-plus" />
                        <span className="mx-3">Save as draft</span>
                    </ButtonSoft>
                </div>    
            }
        </>

	)
}