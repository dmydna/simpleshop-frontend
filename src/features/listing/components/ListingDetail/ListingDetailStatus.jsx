import AlertSoft from "@/components/common/AlertSoft";
import { useMemo } from "react";

export default function ListingDetailStatus({showNotice=false, stock, meta, className, children }){
	
    const status = useMemo(()=>{
        return meta?.status
    },[meta])



    if(status === "INACTIVE"){
        return (
        <>    
        <AlertSoft>
            <i className="bi bi-info-circle me-2 fs-5"></i>
            <span className="m-1">Listing unavailable</span> 
        </AlertSoft>
        {showNotice &&
            <small className="small text-center text-secondary w-100">
                This listing is currently unavailable
            </small>}
        </>
        )
    }

    if(meta?.status === "DRAFT"){
        return(
            <>
            <AlertSoft>
                  <i className="bi bi-info-circle me-2 fs-5"></i>
                  <span className="m-1">Not published</span> 
            </AlertSoft>  
            {showNotice &&
            <small className="small text-center text-secondary w-100">
                This listing isn't published yet
            </small>}
            </>          
        )
    }

    if(status === "DELETED"){
        return(
            <>
            <AlertSoft variant="danger">
                  <i className="bi bi-info-circle me-2 fs-5"></i>
                  <span className="m-1">Listing removed</span> 
            </AlertSoft> 
            { showNotice &&
            <small className="small text-center text-secondary w-100">
                This listing is no longer available
            </small>}            
            </>           
        )
    }

    if(!stock){
        return(
            <>
            <AlertSoft variant="dark">
                  <i className="bi bi-info-circle me-2 fs-5"></i>
                  <span className="">Unavailable</span> 
            </AlertSoft>
            {showNotice &&
            <small className="small text-center text-secondary w-100">
                This listing is currently out of stock
            </small>}
            </>                        
        )
    }

	return(
       <> {children}  </>
	)
}
