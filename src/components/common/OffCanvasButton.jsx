import { Card } from "react-bootstrap";
import { IconTintyColor } from "@/components/common/IconTintyColor";
import { IconTint, Tintify } from "@/components/common/FloatButtonCollection";
import { useUrlState } from "@/hooks/useUrlState";
import { useUrlParamsLegacy } from "@/hooks/useUrlParamsLegacy";


export default function OffCanvasButton({icon, className}){
	
    const { setSearchParams } = useUrlState()
    const {modalParam} = useUrlParamsLegacy()


	const handle = () => {
        if(modalParam && modalParam == 'offCanvas'){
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