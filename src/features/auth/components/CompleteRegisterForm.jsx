
import ButtonSoft from "@/components/common/ButtonSoft";
import FetchState from "@/components/common/FetchState";
import PublicRoute from "@/components/common/PublicRoute";
import FormProfile from "@/features/profile/components/FormProfile";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { UpdateProfileDTO } from "@/utils/schemas";
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Button, Col } from "react-bootstrap";
import { useForm } from 'react-hook-form';


function CompleteRegisterForm({ children, className, style }) {

    const { profile, updatePerfil, loading, setError, error, success, setSuccess, fetchData  } = useProfile()

    const { register, reset, handleSubmit, formState: { errors } } 
        = useForm({ 
            resolver: zodResolver(UpdateProfileDTO), 
            defaultValues: profile,
            // mode: 'onTouched', 
            // reValidateMode: 'onChange'
        });


    useEffect(()=>{
        fetchData()
    },[])

    useEffect(() => {
        if (profile) reset({ ...profile})
    }, [profile, reset]);

    const onSubmit = async (data) => {
        await updatePerfil(data)
    };

    return (
        
        <PublicRoute>
            <Col className={`${className} mx-auto`} style={{ ...style, minHeight: '400px' }}>

                <FetchState
                    hook={{ loading, error, setError, success, setSuccess }}
                >
                    <>
                        {children}

                        <FormProfile 
                            id={"informationPerfilForm"} 
                            submit={handleSubmit(onSubmit)} 
                            formHook={{ errors, register }}
                        />

                        <ButtonSoft 
                            className="w-100 my-2 rounded-3"
                            form='informationPerfilForm' 
                            variant="primary" 
                            type="submit"
                        > 
                            Actualizar
                        </ButtonSoft>
                    </>    
                </FetchState>

            </Col>
        </PublicRoute>

    )

}
export default CompleteRegisterForm;
