import BadgeSoft from "@/components/common/BadgeSoft"
import { useUrlState } from "@/hooks/useUrlState"


export default function ReviewButton({reviewId}){
	
	const { setSearchParams } = useUrlState()
	
	const handle = () =>{
		setSearchParams(prev => ({...prev, id:reviewId }))
	}

	return (
	  <div onClick={handle}>		
	  	<BadgeSoft style={{lineHeight: '20px'}} className={"fw-medium"} variant={"primary"}>
	  		<i className="bi bi-star mx-2"></i>
        	    valorar producto
	  	</BadgeSoft>	
	  </div>
      )
}
