import { useUrlParams } from "@/hooks/useUrlParams";
import { useUrlState } from "@/hooks/useUrlState";
import { MODE } from "@/utils/enums";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function TitleForm(){
	
  	const [title, setTitle] = useState()
  	
    const { mode } = useUrlParams();
    
    const {setSearchParams} = useUrlState()

    const location = useLocation();

	useEffect(() => {

       const [domian, subdomian] = location.pathname.split('/').pop().split('-');

	   if(subdomian == "list"){
        	setTitle(`${domian}`)
	   }
    
	   if(subdomian == "form"){
        	if (mode == MODE.EDIT) setTitle(`Edit ${domian}`);
        	if (mode == MODE.CREATE || MODE.CLONE) setTitle(`Add ${domian}`);
        	if (mode == MODE.VIEW) setTitle(`${domian} Summary `);
	   }

    }, [mode, location.pathname])

    
	return (
        <div className="d-flex justify-content-between mb-3">
            <p className="fw-medium fs-5 text-capitalize">{ title }</p>
            <i onClick={() => setSearchParams(prev => ({ ...prev, modal: "action" }))} 
                className="d-block d-md-none btn btn-light mb-3 bi bi-gear">
            </i>
        </div>	
     )
}