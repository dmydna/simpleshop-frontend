import {  useMemo } from "react";
import { useSearchParams } from "react-router-dom";



/** Este componete  declara todos los parametros busquedas que se usaran en la app*/
export const useUrlParamsLegacy = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const itemId = searchParams.get('hash') || searchParams.get('id');
    const copyMode = searchParams.get('mode') === 'copy';

    const allParams = useMemo(() => searchParams.toString(),[searchParams])

    const redirectParam = searchParams.get('redirect_url');

    const editMode = searchParams.get('mode') === 'edit';
    const draftMode = searchParams.get('mode') === 'draft';
    const viewMode = searchParams.get('mode') === 'view';
    const createMode = searchParams.get('mode') === 'create';
    const create_draftMode = searchParams.get('mode') === 'create.draft';
    const edit_draftMode = searchParams.get('mode') === 'edit.draft';
    const validate = searchParams.get('validate');

    const availabilityParam = searchParams.get('availability');

    const tableVersion = searchParams.get('tableVersion');
    const pageVersion = searchParams.get('pageVersion');

    const tagsParam = searchParams.get('tags');
    const hashParam = searchParams.get('hash');
    const pageParam = searchParams.get('page');
    const idParam = searchParams.get('id');
    const searchParam = searchParams.get('search');
    const queryParam = searchParams.get('query');
    const categoryParam = searchParams.get('category');
    const statusParam = searchParams.get('status');
    const roleParam = searchParams.get('role');
    const skuParam = searchParams.get('sku');
    const sortParam = searchParams.get('sort');
    const modeParam = searchParams.get('mode');
    const minPrice =  searchParams.get('minPrice');
    const maxPrice =  searchParams.get('maxPrice');
    const dialogParam = searchParams.get('dialog');
    const modalParam = searchParams.get('modal');

    const isModeEdit   = searchParams.get('mode') === 'edit';
    const isModeDraft  = searchParams.get('mode') === 'draft';
    const isModeView   = searchParams.get('mode') === 'view';
    const isModeCreate = searchParams.get('mode') === 'create';

    const isModalBanCreate = searchParams.get('modal') == "ban-create";
    const isModalBanUpdate = searchParams.get('modal') == "ban-update";

    const filterParam = searchParams.get('filter');
    const showParam   = searchParams.get('show');

    const typeParam   = searchParams.get('type');
    const actionParam = searchParams.get('action');

    return {
       editMode, viewMode, createMode, copyMode, actionParam,
       draftMode, edit_draftMode,create_draftMode,itemId,
       availabilityParam, tableVersion, tagsParam, hashParam, pageParam,
       idParam, searchParam, categoryParam, statusParam, roleParam, skuParam,
       sortParam, filterParam, allParams,
       pageVersion, modeParam, minPrice, maxPrice, dialogParam, modalParam,
       validate, queryParam, typeParam, redirectParam, showParam, setSearchParams
    }
}
