import FormAccount from "@/features/user/components/UserForm/FormAccount";
import FormBasic from "@/features/user/components/UserForm/FormBasic";
import { useUserForm } from "@/features/user/hooks/useUserForm";
import { useEffect } from "react";
import FetchState from "@/components/common/FetchState";
import CreateButton from "@/features/listing/components/ListingForm/CreateButton";
import UpdateButton from "@/features/listing/components/ListingForm/UpdateButton";
import FormUserImage from "../components/UserForm/FormUserImage";
import { useUrlParams } from "@/hooks/useUrlParams";

export default function UserFormPage() {

    const crudHook = useUserForm()
    const { loading, error, setError, success, setSuccess, setId, currentItem } = crudHook

    const { id } = useUrlParams()

    useEffect(() => {
        if (id) setId(id)
    }, [id])

    return (
        <FetchState.Modal 
            hook={{ loading, error, setError, success, setSuccess }} 
        >
            <>

                <FormBasic className={"mb-2"} crudHook={crudHook} >
                    User Information
                    <hr className="text-secondary" />
                </FormBasic>
            
                <FormAccount className={"mb-4"} crudHook={crudHook} >
                    Personal Information
                    <hr className="text-secondary" />
                </FormAccount>
            
                <FormUserImage  crudHook={crudHook}>
                    User Image
                    <hr className="text-secondary" />
                </FormUserImage>

                <hr className="text-secondary" />
                <div className="d-flex mt-5 justify-content-center gap-3">
                    <CreateButton {...crudHook} />
                    <UpdateButton {...crudHook} />
                </div>    


            </>
        </FetchState.Modal>
    )
}
