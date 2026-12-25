import { useAuthContext } from "@/features/auth/contexts/AuthContext";
import FeedbackError from "@common/FeedbackError"
import { useUrlParams } from "@/hooks/useUrlParams";
import {  useNavigate } from "react-router-dom";
import ButtonSoft from "./ButtonSoft";
import PlaceholderIcon from "./PlaceholderIcon";


export const FeedbackMessage = ({
                             icon = "bi-exclamation-circle",
                             title,
                             error,
                             actionLabel,
                             onAction,
                             children,
                             message,
                             variant="secondary",
                             listFix=false, // force center list fallbacks
                             showDetails = true,
                             config,
                             ignoreParams=false,
                         }) => {



    const {isAdmin} = useAuthContext()
    const { redirectUrl, source } = useUrlParams()
    const navigate = useNavigate()

    const detailedMessage = error?.message || error?.error || "Ocurrió un error desconocido.";
    const genericMessage = "Hubo un error al procesar la solicitud. Intente nuevamente.";
    
    const displayMessage = isAdmin ? detailedMessage : genericMessage;
    const hasDetails = isAdmin && detailedMessage !== genericMessage;

    const handleAction = (onAction, redirectUrl, source) => {
        if(typeof onAction == 'function'){ onAction();}
        if(error) return; // solo redirije si no hay error!
        if(ignoreParams) return;
        if(redirectUrl){navigate(redirectUrl); return}
        if(source){navigate(source);}
    }

    return (
        <div style={{maxWidth: '600px'}} className={`d-block mx-3 mx-md-auto my-auto h-100`}>
            <div className={`row justify-content-center align-items-center flex-fill h-100 ${ listFix ? 'min-vh-md-70' : ''} `}>
                <div className="col-12 text-center">
                    <div className="mb-4">

                     {children?.icon ||
                    
                     // <IconTint 
                     //    variant={variant} 
                     //    icon={icon} 
                     //    size={ config?.icon?.size || 80} 
                     //    fs={   config?.icon?.fs || 1 } />}  

                    <PlaceholderIcon 
                        variant={variant} 
                        icon={icon} 
                        size={ config?.icon?.size || 80} 
                        fs={   config?.icon?.fs || 1 } />}  


                    </div>

                    {/* Texto refinado */}
                    <h3 className="fs-5 fw-light text-dark mb-2">{title}</h3>
                    <p 
                       className="text-muted small mx-auto mb-2" 
                       style={{ overflow: 'auto', maxWidth: '280px', lineHeight: '1.4' }}>
                        { error ? displayMessage.substr(0, 40) + "..." : message}
                    </p>
                   { error && hasDetails && showDetails && (
                       <FeedbackError 
                           detailedMessage={detailedMessage} 
                           error={error} 
                        />
                    )}
                    {/* Botón condicional (solo aparece si hay una acción) */}
                    {(onAction || redirectUrl || source) && (
                        <ButtonSoft
                            variant={variant}
                            className="btn btn-sm rounded-3 my-2 px-2 py-1"
                            onClick={() => handleAction(onAction, redirectUrl, source)}
                        >  
                                {config?.button?.icon && 
                                  <i className={`bi ${config?.button?.icon} me-2`} />
                                }
                                {actionLabel}
                            
                        </ButtonSoft>
                    )}

                </div>
            </div>
        </div>    
    );
};
