import { HoverFillButton } from "@/components/common/ButtonFloatCollection";
import { useUrlState } from "@/hooks/useUrlState";


export default function SharedFloatButton({style, className}){
	
    const { setSearchParams } = useUrlState()

    const handleShowShared= () => {
      setSearchParams(prev  => ({...prev, modal: 'shared'}))
    }

	return (
        <HoverFillButton
           style={style}
           className={className || ''} 
           action={ handleShowShared }
           icon={"share"}
        />
	)
}
