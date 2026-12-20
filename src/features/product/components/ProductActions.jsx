import ButtonLink from "@/components/common/ButtonLink";
import { ConfirmMessage } from "@/components/common/ConfirmMessage";
import { CrudActions } from "@/components/common/CrudActions";
import HrParagraph from "@/components/common/HrParagraph";
import ModalConfirm from "@/components/common/ModalConfirm";
import { MSG_PRODUCT_INACTIVE } from "@/components/common/MsgConfirm";
import { useProductForm } from "@/features/product/hooks/useProductForm";
import { useUrlParams } from "@/hooks/useUrlParams";
import { modalQuery } from "@/utils/enums";
import { URL_PRODUCT_CRUD, URL_PRODUCT_LIST } from "@/utils/links";
import { MODAL, MODE } from "@/utils/urlConstants";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ProductDangerAction from "./ProductDangerAction";
import { useUrlState } from "@/hooks/useUrlState";


  // TODO: manejar rutas muertas de ProductList/ProductForm.
export default function ProductActions({ close, className }) {


    const crudHook = useProductForm()
    const { setId, currentItem, setCurrentItem, success, refreshElem } = crudHook;
 
    // Navigation
    const navigate = useNavigate();

    //Params
    const { setSearchParams } = useUrlState();
    const {mode, id} = useUrlParams()

    // URLs
    const FORM_URL = URL_PRODUCT_CRUD;
    const LIST_URL = URL_PRODUCT_LIST;

    useEffect(() => {
        if (id) { setId(id) } else { setCurrentItem(null) }
        if (success) { 
            refreshElem(); // refrescar elemento (local)
            setSearchParams(prev => ({ 
              ...prev, tableVersion: Date.now()// refrescar lista (global)
            })) 
        }
    }, [id, success])


   const status = useMemo(()=> ({
        draft:    currentItem?.meta?.status == "DRAFT",
        active:   currentItem?.meta?.status == "ACTIVE",
        inactive: currentItem?.meta?.status == "INACTIVE"
   }),[currentItem])

   const handle = useMemo(()=> {
        const common = `id=${currentItem.id}&source=${window.location.pathname}`
        return{
            clone:    () => navigate(`${FORM_URL}?mode=${MODE.CREATE}&${common}`),
            edit:     () => navigate(`${FORM_URL}?mode=${MODE.EDIT}&${common}`),
            summary:  () => navigate(`${FORM_URL}?mode=${MODE.VIEW}&${common}`),
            deactive: () => setSearchParams(prev => ({...prev, modal: modalQuery.DEACTIVATE})),
            activate: () => setSearchParams(prev => ({...prev, modal: modalQuery.ACTIVATE})),
            delete:   () => setSearchParams(prev => ({...prev, modal: modalQuery.DELETE})),
        }
    },[currentItem])


    return (
        <div className={className}>

            <CrudActions close={close}  {...crudHook} >


                    {/** Item Config **/}
                    
                    <ButtonLink
                        icon="bi-pencil"
                        handle={ handle.edit }
                        visible={ status.active }
                    >
                        Edit
                    </ButtonLink>


                    <ButtonLink
                        icon="bi-copy"
                        handle={ handle.clone }
                        visible={ id }
                    >
                        Clone
                    </ButtonLink>


                    <ButtonLink
                        icon="bi-three-dots"
                        handle={ handle.summary }
                        visible={ mode != 'create' }
                    >
                        Summary
                    </ButtonLink>

                    {mode != MODE.CREATE && <hr className="my-1 visually-hidden"/> }


                    <HrParagraph>Danger Zone</HrParagraph>

                    <ButtonLink
                        icon="bi-trash3"
                        handle={ handle.delete }
                        visible={ true }
                    >
                        Delete
                    </ButtonLink>

                    {mode != MODE.CREATE && <hr className="my-1 visually-hidden"/> }

                    {/** List Actions **/}

                    <ButtonLink
                        visible={false}
                        icon="bi-file-earmark"
                        disabled={true}
                    >
                        Import File
                    </ButtonLink>


                    <ButtonLink
                        visible={false}
                        icon="bi-file-earmark"
                        disabled={true}
                    >
                        Export File
                    </ButtonLink>

                    <ButtonLink
                        className={'mt-3'}
                        visible={ window.location.pathname != LIST_URL && false }
                        handle={() => navigate(LIST_URL) }
                        icon="bi-chevron-left"
                    >
                        Volver a lista
                    </ButtonLink>

                    <ProductDangerAction />

            </CrudActions>

        </div>
    )
}

