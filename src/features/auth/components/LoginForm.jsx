import React, { useState } from "react";
import {Alert, Button, Col, Form} from "react-bootstrap";
import {Link, useNavigate} from "react-router-dom";
import {useForm} from "@hooks/useForm.js";
import { useAuthContext } from "@f/auth/contexts/AuthContext.jsx";
import { useUrlParams } from "@/hooks/useUrlParams";
import { ERROR_CODE } from "@/utils/enums";
import SubmitButton from "@/components/common/ButtonState";



function LoginForm({ children, style, className}){

    const { login, loading, error,  setReset } = useAuthContext();
    const { onChange, formData} = useForm()
    const navigate = useNavigate();
    const { redirectUrl } = useUrlParams()

    const [hidePassword, setHidePassword] = useState(true)

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try {
            await login(formData)
            setReset(true),
            navigate(redirectUrl? decodeURI(redirectUrl) : '/user')
        }catch(err){
            console.error(err)
        }
   }

   const showPassword = () => {
        setHidePassword(prev => !prev)
   }



    return (

        <Col className={`${className} mx-auto`} style={style}>
                {children}
            <Form  onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Usuario</Form.Label>
                    <Form.Control
                        type="text"
                        name="username"
                        placeholder="username o email"
                        value={formData.username}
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
                    loading={loading} 
                    code={ERROR_CODE.BAD_CREDENTIALS}
                    error={error}
                    className="w-100 my-2">
                    Acceder
                </SubmitButton>

                <div className="d-flex justify-content-center m-2">
                   <p className="me-2">¿Aun no tienes una cuenta?</p>
                    <Link to={"/register"}>
                        <p className="text-primary fw-bold">Registrarme</p>
                    </Link>
                </div>

            </Form>
        </Col>
    )


}


export default LoginForm;
