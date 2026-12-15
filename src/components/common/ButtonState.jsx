import { useEffect } from "react";
import {Alert, Button} from "react-bootstrap";

export default function SubmitButton({variant="primary",className="", children, loading, error, code=null}){
	
	useEffect(()=>{
		console.log(JSON.stringify(error))
	},[error])

	return(
		<>


		{(code ? code == error?.status : error)  &&
        	<div className={`${ error ? 'opacity-100' : 'opacity-0'}`} >
        	    <Alert className="small overflow-hidden text-truncate mb-2" variant="danger">
        	    	<i className="bi bi-exclamation-triangle" />
        	    	<span className="mx-2">{error?.message || error?.error || ""}</span>
        	    </Alert>
        	</div>
		}


        {loading ?
            <Button variant={variant}  className={`${className}  position-relative`}  disabled>
                <div style={{scale: ".8", left: "10px", top: "1px" }}
                     className="spinner-border text-white scale-50 position-absolute" role="status"
                >
                </div>
                Cargando...
            </Button>
            : <Button variant={variant} type="submit" className={className} >{children}</Button>
        }



        </>
	)
}