import ButtonSoft from "@/components/common/ButtonSoft";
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
        <>
            {mode == MODE.CREATE && 
                <div style={{ width: '200px' }} className="m-2">
                    <ButtonSoft  className="w-100" variant={"primary"} onClick={() => handleAction(handle, validation)}>
                        <i className="bi-sticky" />
                        <span className="mx-3">Create New</span>
                    </ButtonSoft>
                </div>    
            }
        </>    
	)
}