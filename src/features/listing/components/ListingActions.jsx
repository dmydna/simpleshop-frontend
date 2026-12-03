import ButtonLink from "@/components/common/ButtonLink";
import { CrudActions } from "@/components/common/CrudActions";
import { useListingForm } from "@/features/listing/hooks/useListingForm";
import { useUrlParamsLegacy } from "@/hooks/useUrlParamsLegacy";
import { useUrlState } from "@/hooks/useUrlState";
import { URL_LISTING_CRUD, URL_LISTING_LIST, URL_PRODUCT_CRUD } from "@/utils/links";
import { useEffect, useMemo } from "react";
import {  useNavigate } from "react-router-dom";
import HrParagraph from "@/components/common/HrParagraph";
import ListingUpdateStatus from "./ListingUpdateStatus";
import { modalQuery, MODE } from "@/utils/enums";


export default function ListingActions({ close, className }) {

    const crudHook = useListingForm()
    const { setId, currentItem, setCurrentItem, success, refreshElem } = crudHook

    // Navigation
    const navigate = useNavigate();

    //Params
    const { setSearchParams } = useUrlState();
    const { modeParam, idParam, tableVersion } = useUrlParamsLegacy()

    // URLs
    const FORM_URL = URL_LISTING_CRUD;
    const LIST_URL = URL_LISTING_LIST;


    useEffect(() => {
        if (idParam) { setId(idParam) } 
        else { setCurrentItem(null) }
        if (tableVersion) { refreshElem();}
    }, [idParam, success, tableVersion])

 
   const status = useMemo(()=> ({
        draft:    currentItem?.meta?.status == "DRAFT",
        active:   currentItem?.meta?.status == "ACTIVE",
        inactive: currentItem?.meta?.status == "INACTIVE"
   }),[currentItem])

    const handle = useMemo(()=> ({
        // modificar estatus:
        delete:    () => setSearchParams(prev => ({...prev, modal: modalQuery.DELETE}   ) ),
        activate:  () => setSearchParams(prev => ({...prev, modal: modalQuery.ACTIVATE} ) ),
        deactive:  () => setSearchParams(prev => ({...prev, modal: modalQuery.DEACTIVATE} ) ),
        // otras actiones:
        create:  () => navigate(`${FORM_URL}?mode=${MODE.CREATE}`),
        specs :  () => navigate(`${URL_PRODUCT_CRUD}?mode=${MODE.VIEW}
            &id=${currentItem?.productId}`) ,
        edit2:   () => navigate(`${FORM_URL}?mode=${MODE.EDIT_DRAFT}&id=${currentItem?.id}`), 
        clone:   () => navigate(`${FORM_URL}?mode=${MODE.CREATE}&id=${currentItem.id}`),
        edit:    () => navigate(`${FORM_URL}?mode=${MODE.EDIT}&id=${currentItem.id}`),
        summary: () => navigate(`${FORM_URL}?mode=${MODE.VIEW}&id=${currentItem.id}`),
        preview: () => navigate(`/p/${currentItem.id}`),
   }),[currentItem])



    return (
        <div className={className}>

            <CrudActions close={close} {...crudHook} >
            

                    <ButtonLink
                        handle={ handle.specs }
                        icon="bi-box-seam"
                        visible={modeParam != 'create'}
                    >
                        Product Specs
                    </ButtonLink>

                    <ButtonLink
                        handle={ handle.preview }
                        icon="bi-link-45deg"
                        visible={modeParam != 'create'}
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

                    <hr style={{opacity: '0.2'}} className="my-1"/> 
                    
                    <ButtonLink
                        visible={modeParam != 'create'}
                        handle={ handle.edit }
                        icon="bi-pencil"
                    >
                        Edit
                    </ButtonLink>

                    <ButtonLink
                        visible={modeParam != 'create'}
                        handle={ handle.clone }
                        icon="bi-copy"
                    >
                        Clone
                    </ButtonLink>

                    <ButtonLink
                        visible={idParam}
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
                        visible={!idParam}
                        icon="bi-upload"
                        handle={() => navigate('/faqs')}
                    >
                        Import File
                    </ButtonLink>


                    <ButtonLink
                        disabled={true}
                        visible={!idParam}
                        icon="bi bi-download"
                        handle={() => navigate('/faqs')}
                    >
                        Export File
                    </ButtonLink> 
        
                    <ListingUpdateStatus/>


            </CrudActions>

        </div>
    )
}

