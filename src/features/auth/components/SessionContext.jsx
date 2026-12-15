import { useEffect, useState } from "react";
import { onTokenExpired } from "@/utils/session.js";
import { Modal } from "react-bootstrap";
import FallbackCookieHoax from "@/features/fallback/components/FallbackCookieHoax";


// Nota: onTokenExpired captura un custom event despachado por api.js
// - El componente no necesita saber si el usuario esta logeado.
// - El custom event, se dispara cuando se envia una cookie muerta.
export default function SessionContext({logout}) {

    const [ show, setShow ] = useState(false) // estado privado

    useEffect(() => {
        return onTokenExpired(() => {
        // Si navegaba en público sin sesión activa, no modificamos la URL ni cortamos nada
        //setSearchParams(prev => ({...prev, session: 'expired'}))  
        setShow(true)  
    });
    }, []);

    const handleClose = () => {
            setShow(false);
            logout(`/login?source=${window.location.pathname}`)
    }

    return  (
        <Modal
            show={show}
            onHide={setShow}
            size={"sm"}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            backdrop={"static"}
        >
            <Modal.Body className="p-0">
                <div className='p-3f'>
                    {/*<FallbackExpiredSession handle={ handleClose } />*/}
                    <FallbackCookieHoax handle={ handleClose }/>
                </div>
            </Modal.Body>
        </Modal>
        )
}
