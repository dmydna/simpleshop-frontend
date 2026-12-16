import React from "react";
import {useNavigate} from "react-router-dom";
import '/src/styles/animations.css'
import {FeedbackMessage} from "@common/FeedbackMessage.jsx";
import CenterLayout from "@/components/layout/CenterLayout";


function Page403Forbidden(){

    const navigate = useNavigate();
    const goToHome = () => {
        navigate("/")
    }
    const error = 'Acceso restringido';
    return (
        <CenterLayout>
        <FeedbackMessage
            title="403 forbidden"
            message={error}
            icon="bi-exclamation-circle"
            actionLabel="volver a Incio"
            onAction={goToHome}
        />
        </CenterLayout>
    )
}

export default Page403Forbidden;
