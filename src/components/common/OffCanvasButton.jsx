import { IconTint } from "@/components/common/FloatButtonCollection";
import { useUrlState } from "@/hooks/useUrlState";
import { useUrlParams } from "@/hooks/useUrlParams";


export default function OffCanvasButton({icon, className}){
	
    const { setSearchParams } = useUrlState()
    const { modal } = useUrlParams()

	const handle = () => {
        if(modal && modal == 'offCanvas'){
            setSearchParams(prev => ({...prev, modal: null }))
        }else{
            setSearchParams(prev => ({...prev, modal: 'offCanvas' }))

        }
    }

	return (
        <div className={`${className} position-absolute`} onClick={handle} 
            style={{top: '15px', right: '10px'}}>
            <IconTint icon={icon || "three-dots-vertical"} />
        </div>
	)
}