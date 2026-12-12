import React, { useState } from "react";
import { Alert, Button, Col, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useForm } from "@hooks/useForm.js";
import { useAuthContext } from "@f/auth/contexts/AuthContext.jsx";
import FetchState from "@/components/common/FetchState";
import ProtectedRoute from "@/components/common/ProtectedRoute";


function ChangePasswordForm({ children, style, className }) {

    const { loading, error, changePassword, fetchStatus } = useAuthContext();
    const { onChange, formData } = useForm()
 
    const handleSubmit = async (e) => {
        e.preventDefault();
        await changePassword(formData)
    };

    const [hidePassword0, setHidePassword0] = useState(true)
    const [hidePassword1, setHidePassword1] = useState(true)

   const showPassword0 = () => {
        setHidePassword0(prev => !prev)
   }

   const showPassword1 = () => {
        setHidePassword1(prev => !prev)
   }

    return (
        <ProtectedRoute>
            <Col className={`${className} mx-auto my-auto`} style={style}>
                <FetchState hook={fetchStatus}>
                    <>
                    {children}
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3 position-relative w-100">
                            <Form.Label>Current Password</Form.Label>
                            <Form.Control
                                type={hidePassword0 ? "password" : "text"}
                                name="oldPassword"
                                placeholder="Ingrese contraseña"
                                value={formData.oldPassword}
                                onChange={onChange}
                            />
                            <i  onClick={showPassword0}   
                                style={{ bottom: 7, right: 10, opacity: '.7' }}
                                className={`pointer bi bi-eye${hidePassword0 ? '' : '-slash'} 
                                position-absolute`} 
                            />
                        </Form.Group>
                        <Form.Group className="mb-3 position-relative w-100">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type={hidePassword1 ? "password" : "text"}
                                name="newPassword"
                                placeholder="Ingrese contraseña"
                                value={formData.newPassword}
                                onChange={onChange}
                            />
                            <i  onClick={showPassword1}   
                                style={{ bottom: 7, right: 10, opacity: '.7' }}
                                className={`pointer bi bi-eye${hidePassword1 ? '' : '-slash'} 
                                position-absolute`} 
                            />
                        </Form.Group>
                        <div className={`${error ? 'opacity-100' : 'opacity-0'}`} >
                            <Alert variant="danger">{error}</Alert>
                        </div>

                        {loading ?
                            <Button variant="primary" className="w-100 position-relative my-2 " disabled>
                                <div style={{ scale: ".8", left: "10px", top: "1px" }}
                                    className="spinner-border text-white scale-50 position-absolute" role="status"
                                >
                                </div>
                                Cargando...
                            </Button>

                            : <Button variant="primary" type="submit" className="w-100 my-2" >Confirmar</Button>
                        }

                        <div className="d-flex justify-content-center m-2">
                            <p className="me-2">¿Olvidaste tu contraseña?</p>
                            <Link to={"/faqs"}>
                                <p className="text-primary fw-bold">Restaurar</p>
                            </Link>
                        </div>

                    </Form>
                    </>
                </FetchState>
            </Col>
        </ProtectedRoute>
    )


}


export default ChangePasswordForm;
