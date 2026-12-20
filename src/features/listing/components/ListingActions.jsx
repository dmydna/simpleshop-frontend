import ButtonLink from "@/components/common/ButtonLink";
import { CrudActions } from "@/components/common/CrudActions";
import { useListingForm } from "@/features/listing/hooks/useListingForm";
import { useUrlState } from "@/hooks/useUrlState";
import { URL_LISTING_CRUD, URL_LISTING_LIST, URL_PRODUCT_CRUD } from "@/utils/links";
import { useEffect, useMemo } from "react";
import {  useNavigate } from "react-router-dom";
import HrParagraph from "@/components/common/HrParagraph";
import ListingDangerActions from "./ListingDangerActions";
import { modalQuery, MODE } from "@/utils/enums";
import { useUrlParams } from "@/hooks/useUrlParams";


export default function ListingActions({ close, className }) {

    const crudHook = useListingForm()
    const { setId, currentItem, setCurrentItem, success, refreshElem } = crudHook

    // Navigation
    const navigate = useNavigate();

    //Params
    const { setSearchParams } = useUrlState();
    const { mode , id, tableVersion } = useUrlParams()

    // URLs
    const FORM_URL = URL_LISTING_CRUD;
    const LIST_URL = URL_LISTING_LIST;


    useEffect(() => {
        if (id) { setId(id) } 
        else { setCurrentItem(null) }
        if (tableVersion) { refreshElem();}
    }, [id, success, tableVersion])

 
   const status = useMemo(()=> ({
        draft:    currentItem?.meta?.status == "DRAFT",
        active:   currentItem?.meta?.status == "ACTIVE",
        inactive: currentItem?.meta?.status == "INACTIVE"
   }),[currentItem])

    const handle = useMemo(()=> {
        const common = `id=${currentItem.id}&source=${window.location.pathname}`
        return{
            // modificar estatus:
            delete:    () => setSearchParams(prev => ({...prev, modal: modalQuery.DELETE}   ) ),
            activate:  () => setSearchParams(prev => ({...prev, modal: modalQuery.ACTIVATE} ) ),
            deactive:  () => setSearchParams(prev => ({...prev, modal: modalQuery.DEACTIVATE} ) ),
            // otras actiones:
            create:  () => navigate(`${FORM_URL}?mode=${MODE.CREATE}`),
            specs :  () => navigate(`${URL_PRODUCT_CRUD}?mode=${MODE.VIEW}&${common}`) ,
            edit2:   () => navigate(`${FORM_URL}?mode=${MODE.EDIT_DRAFT}&${common}`), 
            clone:   () => navigate(`${FORM_URL}?mode=${MODE.CREATE}&${common}`),
            edit:    () => navigate(`${FORM_URL}?mode=${MODE.EDIT}&${common}`),
            summary: () => navigate(`${FORM_URL}?mode=${MODE.VIEW}&${common}`),
            preview: () => navigate(`/p/${currentItem.id}`)
        }
    },[currentItem])



    return (
        <div className={className}>

            <CrudActions close={close} {...crudHook} >
            

                    <ButtonLink
                        handle={ handle.specs }
                        icon="bi-box-seam"
                        visible={mode != MODE.CREATE}
                    >
                        Product Specs
                    </ButtonLink>

                    <ButtonLink
                        handle={ handle.preview }
                        icon="bi-link-45deg"
                        visible={mode != MODE.CREATE}
                    >
                       Go to post
                    </ButtonLink>


                    <ButtonLink
                        disabled={true}
                        icon="bi-image"
                        visible={true}
                    >
                        Change thumbnail
                    </ButtonLink>

                    <hr className="text-secondary my-1"/> 
                    
                    <ButtonLink
                        visible={mode != MODE.CREATE}
                        handle={ handle.edit }
                        icon="bi-pencil"
                    >
                        Edit
                    </ButtonLink>

                    <ButtonLink
                        visible={mode != MODE.CREATE}
                        handle={ handle.clone }
                        icon="bi-copy"
                    >
                        Clone
                    </ButtonLink>

                    <ButtonLink
                        visible={id}
                        handle={ handle.summary }
                        icon="bi-three-dots"
                    >
                        Summary
                    </ButtonLink>


                    <HrParagraph>Danger Zone</HrParagraph>
  
                    <ButtonLink
                        handle={ handle.deactive }
                        icon="bi-eye-slash"
                        visible={ status.active }
                    >
                        Deactivate
                    </ButtonLink>

                    <ButtonLink
                        handle={ handle.activate }
                        icon="bi-eye"
                        visible={ !status.active }
                    >
                        Activate
                    </ButtonLink>

                    <ButtonLink
                        visible={true}
                        handle={ handle.delete }
                        icon="bi-trash3"
                    >
                        Delete
                    </ButtonLink>

                    {/** List Actions **/}

                    <ButtonLink
                        disabled={true}
                        visible={!id}
                        icon="bi-upload"
                        handle={() => navigate('/faqs')}
                    >
                        Import File
                    </ButtonLink>


                    <ButtonLink
                        disabled={true}
                        visible={!id}
                        icon="bi bi-download"
                        handle={() => navigate('/faqs')}
                    >
                        Export File
                    </ButtonLink> 
        
                    <ListingDangerActions/>


            </CrudActions>

        </div>
    )
}

