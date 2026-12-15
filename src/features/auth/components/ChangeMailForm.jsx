import React from "react";
import { Alert, Button, Col, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useForm } from "@/hooks/useForm.js";
import { useAuthContext } from "@f/auth/contexts/AuthContext.jsx";
import FetchState from "@/components/common/FetchState";
import SubmitButton from "@/components/common/ButtonState";
// import { success } from "zod";

function ChangeMailForm({ children, style, className }) {

    const { loading, error, changeEmail, fetchStatus } = useAuthContext();
    const { onChange, formData } = useForm()

    const handleSubmit = (e) => {
        e.preventDefault();
        changeEmail(formData)
    };

    return (
            <Col className={`${className} mx-auto`} style={style}>
            <FetchState 
                hook={fetchStatus} >
                {children}
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            placeholder="Ingresa tu contraseña"
                            value={formData.password}
                            onChange={onChange}
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>New e-mail</Form.Label>
                        <Form.Control
                            type="email"
                            name="newEmail"
                            placeholder="Ingrese email"
                            value={formData.newEmail}
                            onChange={onChange}
                        />
                    </Form.Group>

                    <SubmitButton 
                        error={error}
                        state={loading} 
                        className="w-100 my-2"  variant="primary" type="submit">
                        Change
                    </SubmitButton>

                    <div className="d-flex justify-content-center m-2">
                        <p className="me-2">¿Olvidaste tu contraseña?</p>
                        <Link to={"/faqs"}>
                            <p className="text-primary fw-bold">Restaurar</p>
                        </Link>
                    </div>

                </Form>
            </FetchState>
            </Col>
    )


}


export default ChangeMailForm;
