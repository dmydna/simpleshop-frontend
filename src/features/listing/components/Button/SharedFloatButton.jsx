import { HoverIcon } from "@/components/common/FloatButtonCollection";
import { useUrlState } from "@/hooks/useUrlState";
import { modalQuery } from "@/utils/enums";

export default function SharedFloatButton({style, className}){
	
    const { setSearchParams } = useUrlState()

    const handleShowShared= () => {
      setSearchParams(prev  => ({...prev, modal: 'shared'}))
    }

	return (
        <HoverIcon
           style={style}
           className={`border rounded-circle bg-wh01 ${className}`} 
           action={ handleShowShared }
           icon={"share"}
        />
	)
}
