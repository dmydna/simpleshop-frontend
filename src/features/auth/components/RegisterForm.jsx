import React, { useState } from "react";
import { Alert, Button, Col, Form } from "react-bootstrap";
import {Link, useNavigate} from "react-router-dom";
import {useForm} from "@hooks/useForm.js";
import { useAuthContext } from "@f/auth/contexts/AuthContext.jsx";
import { URL_VERIFY_ACCOUNT } from "@/utils/links";
import { ERROR_CODE } from "@/utils/enums";
import SubmitButton from "@/components/common/ButtonState";


function RegisterForm({ children, style, className}){

    const navigate = useNavigate();
    const { loading, error, setReset, success, register } = useAuthContext();
    const { onChange, formData} = useForm()

    const [hidePassword, setHidePassword] = useState(true)

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            await register(formData),
            setReset(true),
            ()=>navigate(`${URL_VERIFY_ACCOUNT}?redirect_url=/user`)
        }catch(err){
            console.error(err)
        }   
    }

   const showPassword = () => {
        setHidePassword(prev => !prev)
   }



    return (

        <Col className={`${className} mx-auto`} style={ {...style, minHeight: '400px'}}>
            {children}

            <Form  onSubmit={handleSubmit}>

                <Form.Group className="mb-3">
                    <Form.Label>Usuario</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Ingrese usuario"
                        name="username"
                        value={formData?.username || ''}
                        onChange={onChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3 position-relative w-100">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control
                        type={hidePassword ? "password" : "text"}
                        name="password"
                        placeholder="password"
                        value={formData.password}
                        onChange={onChange}
                    />
                    <i 
                     onClick={showPassword}   
                     style={{ bottom: 7, right: 10, opacity: '.7' }}
                     className={`pointer bi bi-eye${hidePassword? '':'-slash'} position-absolute`}/>
                </Form.Group>

               

                <SubmitButton 
                    code={ERROR_CODE.USERNAME_ALREADY_EXISTS}
                    error={error}
                    state={loading} className="w-100 my-2"  variant="primary" type="submit">
                    Registrarse
                </SubmitButton>

                <div className="d-flex justify-content-center m-2">
                    <p className="me-2">¿Ya tienes una cuenta?</p>
                    <Link to={"/login"}>
                        <p className="text-primary fw-bold">Iniciar Session</p>
                    </Link>
                </div>

            </Form>

        </Col>
    )


}


export default RegisterForm;
