import { useUrlParams } from "@/hooks/useUrlParams";
import { useEffect } from "react";

/**
 * Agrega busqueda, paginacion y 
 * filtrado basico por searchParams
 */
export const useListingSync = ({ 
    setFilters, 
    setCurrentPage, 
    totalElements 
    }) => {

    const {tags, min$, max$ ,page, query, filter, 
    category, allParams, search} 
    = useUrlParams();

    useEffect(() => {
        if(!search)          { setFilters({})}
        if (tags)            { setFilters( prev => ({ ...prev, tags: tags }) ) }            
        if (!page)           { setCurrentPage(1) }
        if (!isNaN(page))    { setCurrentPage(Number(page)) }
        if (query)           { setFilters({ query: query }) }
        if (category)        { setFilters({category: category}) }
        if (!allParams)           { setFilters({})}
        if (min$ && max$) { setFilters({ minPrice: min$, maxPrice: max$ })}  

    }, [search,min$, max$, tags, page, category, filter, allParams, setFilters, 
        setCurrentPage, totalElements, query])


    return {tags, page, category, query}
}