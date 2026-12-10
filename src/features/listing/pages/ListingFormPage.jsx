import FetchState from "@/components/common/FetchState";
import MultiImageUploaderCrud from "@/features/form/components/MultiImageUploaderCrud";
import FormBasic from "@/features/listing/components/ListingForm/FormBasic";
import FormDetails from "@/features/listing/components/ListingForm/FormDetails";
import FormSku from "@/features/listing/components/ListingForm/FormSku";
import { useListingForm } from "@/features/listing/hooks/useListingForm";
import { useUrlParams } from "@/hooks/useUrlParams";
import { URL_LISTING_LIST } from "@/utils/links";
import CreateButton from "@features/listing/components/ListingForm/CreateButton";
import DraftButton from "@features/listing/components/ListingForm/DraftButton";
import UpdateButton from "@features/listing/components/ListingForm/UpdateButton";
import UpdateDraftButton from "@features/listing/components/ListingForm/UpdateDraftButton";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ListingFormPage() {

    const baseHook = useListingForm()
    const { loading, error, setError, success, setSuccess, setId } = baseHook

    const navigate = useNavigate()
    
    const { id } = useUrlParams()

    useEffect(()=>{
        if(id) setId(id)
    },[id])

    const handleSuccess=()=>{
        navigate(URL_LISTING_LIST)
    }


    return (
        <FetchState.Modal 
            onSuccess={ handleSuccess }
            hook={{ loading, error, setError, success, setSuccess }} 
        >
            <>
                <FormBasic className={"mb-4"} baseHook={baseHook}>
                    <span className="mx-2">General</span>
                    <hr className="text-secondary"/>
                </FormBasic>
                <FormDetails className={"mb-4"} baseHook={baseHook}>
                    <span className="mx-2">Details</span>
                    <hr className="text-secondary"/>
                </FormDetails>
                <FormSku className={"mb-4"} baseHook={baseHook}>
                    <span className="mx-2">Specs</span>
                    <hr className="text-secondary"/>
                </FormSku>

                <MultiImageUploaderCrud className={"mb-4"} baseHook={baseHook}>
                    <span className="mx-2">Images</span>
                    <hr className="text-secondary"/>
                </MultiImageUploaderCrud>    


                <hr className="text-secondary mb-0" />
                <div className="d-flex mt-5 justify-content-center flex-wrap">
                    
                    <CreateButton      {...baseHook} />
                    <UpdateButton      {...baseHook} />
                    <UpdateDraftButton {...baseHook} />
                    <DraftButton       {...baseHook} />
                
                </div>


            </>
        </FetchState.Modal>
    )
}

export default ListingFormPage;
