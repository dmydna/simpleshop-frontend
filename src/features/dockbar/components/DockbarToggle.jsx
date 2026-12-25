import { useAuthContext } from "@/features/auth/contexts/AuthContext";
import { useCallback } from "react";
import PlaceholderIcon from "@/components/common/PlaceholderIcon";

export default function DockbarToggle({id, className}){
	
	const authContext = useAuthContext()

	const handle = useCallback(()=>{
		if (document.querySelector("body")) {
        	const body = document.querySelector("body");
        	if([...body.classList].includes("active-bar")){
        		body.classList.remove("active-bar")
        	}else{
        		body.classList.add("active-bar")
        	}	
		}
	},[])


	return (
		<>
		{authContext?.isAdmin &&
	    	<div id={id} 
	    		onClick={()=>handle()}
	    		style={{left: 5, zIndex:1051}} className={`pointer ${className}`}>
        	    <PlaceholderIcon className="mx-auto" fs={5} size={40} icon="bi-list"  />
        	</div> 
		}
		</>
	)
}