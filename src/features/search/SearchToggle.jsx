import { Button } from "react-bootstrap";
import Search from "./Search";
import { useUrlParams } from "@/hooks/useUrlParams";
import { useUrlState } from "@/hooks/useUrlState";



export default function SearchToggle(){
    
    const { show } = useUrlParams()
    const { setSearchParams } = useUrlState()

    const toggle = (show) => {
      if(show == 'searchbar'){
        setSearchParams(prev=> ({...prev, show:null}) )
        return 
      }
      setSearchParams(prev=> ({...prev, show: "searchbar"}) )
    }

    return (
      <>
        {show == "searchbar" ? 
         '' :
        <Button
          onClick={()=> toggle(show)}
          variant="btn-light"
          className={`bg-transparent  d-xl-none border-0 bi
              ${ show == 'searchbar' ? "bi-x-lg" : "bi-search"} `}>
        </Button>
        }
      </>
    );
}
