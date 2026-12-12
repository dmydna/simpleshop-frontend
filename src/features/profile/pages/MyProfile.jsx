import ButtonSoft from "@/components/common/ButtonSoft";
import FetchState from "@/components/common/FetchState";
import Header from "@/components/layout/Header";
import FormProfile from "@/features/profile/components/FormProfile.jsx";
import { UpdateProfileDTO } from "@/utils/schemas.js";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Button, Spinner } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useProfile } from "../hooks/useProfile";



function MyProfile({ children }) {

    const { profile, updatePerfil, loading, setError, error, success, setSuccess, fetchData } = useProfile()

    const { reset, register, handleSubmit, formState: { errors } } 
        = useForm({ 
            resolver: zodResolver(UpdateProfileDTO), 
            defaultValues: profile,
            // mode: 'onTouched', 
            // reValidateMode: 'onChange'
        });

    useEffect(() => {
        if (profile) {
            reset({ ...profile});
        }
    }, [profile, reset]);

    const onSubmit = async (data) => {
        await updatePerfil(data);
        fetchData()
    };


    return (
        <FetchState.Toast
            hook={{loading, error, setError, success, setSuccess}}
        >
        <div>
            <Header
                title="Informacion Personal"
                subtitle="Aquí puedes gestionar todo lo relacionado con informacion personal."
            />
            
            <FormProfile
                className="mb-4"
                id={"informationPerfilForm"} 
                submit={handleSubmit(onSubmit)} 
                formHook={{errors, register, loading}}
            />

            <hr className="text-secondary" />
            <div    style={{width: '200px'}} className="d-block mx-auto"> 
               <ButtonSoft 
                    className="rounded-4 mx-auto"
                    form='informationPerfilForm' 
                    variant="primary" 
                    type="submit"
                    disabled={loading}
                > 
                    {loading ? 
                          <Spinner size="sm" animation="border" /> 
                          : <i className="bi bi-floppy"></i>} 

                   <span className="mx-3">Save changes</span>
               </ButtonSoft>
           </div>
        </div>
        </FetchState.Toast>


    )

}

export default MyProfile;
