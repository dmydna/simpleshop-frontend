
import { useUrlState } from "@/hooks/useUrlState";
import Search from "./Search";
import SearchToggle from "./SearchToggle";
import { useUrlParams } from "@/hooks/useUrlParams";

function SearchOverlay(){
    const {show} = useUrlParams()
    const {setSearchParams} = useUrlState()

    const handleHide = (e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        if(show == 'searchbar'){
            setSearchParams(prev => ({...prev, show: null}))
        }
    }
    return (
    <div onClick={handleHide} className={`${show == 'searchbar' ? 'header-search-overlay' : ''}`}>
        <div className="d-flex w-100">
            <div className="d-block d-md-none w-100">
              {show == 'searchbar' && 
                // Overlay fix: oculta scrollbar (opcional)
                 <style>{`@media (max-width: 767.98px)  {  body{overflow:hidden} }`}</style> 
              } 
              {show == 'searchbar' && <Search float={false}/> }
            </div>
            <SearchToggle />
        </div>
    </div>
    )
}

export default SearchOverlay;