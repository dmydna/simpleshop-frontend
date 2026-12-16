import { FeedbackMessage } from "@common/FeedbackMessage.jsx";


// TODO: Se debe incluir ExpiredSession en los componentes manejadores de fallbacks.
// Nota: seguir comportamiente segun caso:
//  1. route protected: mostrar Feedback y rediriguir a \login
//  2. route unprotected: mostrar Feedback y refrescar o mostra contenido. 
function FallbackCookieHoax({handle, message}){

    const defaultMsg = "Tus galletitas vencieron y ya no son apta para el consumo." + 
    "Podés desecharlas cuando quieras." 
    return (
        <FeedbackMessage
            variant="brown"
            title="Cookies vencidas"
            message={ message || defaultMsg }
            icon="mic mic-cookie ico-48"
            actionLabel={handle ? "Ok, quiero comerlas!" : null}
            onAction={handle || null }
        />
    )
}

export default FallbackCookieHoax;