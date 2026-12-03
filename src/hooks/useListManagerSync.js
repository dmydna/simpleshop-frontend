import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useUrlParams } from "./useUrlParams";






/** Este hook  sincroniza los parametros busquedas con los componentes
 * que integran las listas crud del dashboard (e.i: ProductTable, ProductFilter)*/
export const useListManagerSync = ({ baseHook }) => {

    const {setFilters, setCurrentPage, totalElements, setId, ...props} = baseHook;

    const [searchParams, setSearchParams] = useSearchParams();

    const {availability, tableVersion, tags, hash,
       id, search, category, role , status,
       sort, min$, max$, query, type, page } = useUrlParams()


    useEffect(() => {
        if (!search)   { setFilters({}) }
        if (availability) {setFilters({ availabilityStatus: availability })}
        if (page)      { setCurrentPage(Number(page))}
        if (!page)     { setCurrentPage(1) }
        if (isNaN(Number(page))) { setCurrentPage(1) }
        if (query)     {
            if(type){
                setFilters({ query: query, qtype: type })
            }else{
                setFilters({ query: query })
            }
        }
        if (type)      {
            if(query){
                setFilters({ query: query, type: type })
            }else{
                setFilters({ qtype: type })
            }
        }
        if (tags)      { setFilters({ tags: tags }) }
        if (role)      { setFilters({ role: role }) }
        if (category)  { setFilters({ category: category }) }
        if (search)    { setFilters({ title: search }) }
        if (hash)      { setId( hash || id ) } else { setId( null ) }
        if (tableVersion)   { props?.refreshData() }
        if (status)    { setFilters({ status: status }) }
        if (sort)      { setFilters({ sort: sort }) }
        if (min$ && max$) {setFilters({ min$, max$ })}

    }, [tags, page, category, tableVersion, status, search, 
        totalElements, availability, setId, sort, min$, max$, 
        query, role, type, hash, id])


    return {
        searchParams,
        setSearchParams,
        hash,
        id
    }
}
