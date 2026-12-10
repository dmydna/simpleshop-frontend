import { FeedbackMessage } from "@common/FeedbackMessage.jsx";
import { useNavigate } from "react-router-dom";

function FallbackEmpty({ico, title, message, variant, className }){

    const navigate = useNavigate();

    const defaultMsg = 'No hay elementos en esta sección. Agrega alguno para comenzar.';

    const config = { icon: {size: 50, fs: 2 }}

    return (
        <FeedbackMessage
            title={title || "Sin contenido"}
            message={message || defaultMsg}
            icon={ico || "bi-journal-plus"}
            variant={variant}
            config={config}
            listFix
        />
    )
}

export default FallbackEmpty;
