import { useEffect, useMemo } from 'react';

export default function NoticeStock({stock}){
	


	const availabity = useMemo(() => {
  	
			let variant = "danger";

    	if (!stock) return {
    		message: "out of stock", 
    		variant: "dark"
    	}

    	let quantity = 0;
    	if (stock > 10) {
    		quantity = "10";
    		variant="danger";
    	}	
    	if (stock > 20) {
    		quantity = "20";
    	  variant ="success";
    	}  
    	if (stock > 30) {
    		quantity = "30";
    		variant ="primary";
    	}	
    	if (stock > 50) 
    		quantity = "50";
	
    	if (quantity != 0) return  {message:`+${quantity} availability`, variant: variant}
    	
    	return { message: `last ${stock} units`, variant: variant}  

  	}, [stock])

	return(
        <div style={{ minWidth: '90px' }} className="small d-inline-flex justify-content-end align-items-center">
          <small className={`bg-${availabity.variant} text-${availabity.variant} bg-opacity-10 rounded-3 px-1  text-end`} >
            <i className="bi bi-exclamation-circle"></i>
            <span className="mx-2">{availabity.message}</span>
          </small>
        </div>
	)
}