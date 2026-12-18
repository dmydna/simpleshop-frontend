import { FeedbackMessage } from "@common/FeedbackMessage.jsx";



//const config = {icon: {fs: 0, size:0}, button: {icon: ""}};

function FallbackError({handle, error, variant="light", fixes, className}){

    const config = {
      icon: {},
      button: {},
    };
    
    config.icon.fs = 1;
    config.icon.size = 60;
    config.button.icon = "bi-arrow-clockwise";

    return (
        <div className={`m-auto ${className || ''}`}>
        <FeedbackMessage
            title="Hubo un error"
            icon="bi-x-circle"
            actionLabel={handle ? "reintentar" : null}
            onAction={handle || null }
            error={error}
            variant="danger"
            listFix={fixes}
            config={config}
        />
        </div>
    )
}

export default FallbackError;