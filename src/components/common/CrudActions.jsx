import FetchState from "@/components/common/FetchState";
import { Button } from "react-bootstrap";
import ButtonFloat from "./ButtonFloat";

export function CrudActions ({children , close, className, loading, error, setError, success, setSuccess}){
	
	return (
        <div className={className}>

            <FetchState.Toast 
                hook={{ loading, error, setError, success, setSuccess }}
            >
                <>
                    <div className="d-flex justify-content-between mb-3">
                        <p style={{ lineHeight: '1.25rem' }} 
                            className="small mb-0 fw-medium p-1 w-100">
                            <i className="bi-gear visually-hidden"></i>
                            <span className="m-0">Config</span>
                        </p>
                        {close && (
                            <ButtonFloat className="border-0 bg-hover" onClick={close}>
                                 <i className="bi-x-lg "></i>
                            </ButtonFloat>
                        )}

                    </div>

                    <hr className="my-2 visually-hidden" />

                    {children}
                </>
              
            </FetchState.Toast>

        </div>


	)
}