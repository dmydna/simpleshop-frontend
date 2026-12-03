import { useListing } from "@f/listing/hooks/useListing.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, Dropdown, Form, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useUrlState } from "@hooks/useUrlState"
import { useUrlParams } from "@/hooks/useUrlParams";

export default function Search({}){

   const inputRef = useRef(null);


    const navigate = useNavigate();
    const { show: showParam} = useUrlParams()
    const { setSearchParams }  = useUrlState() 


    const [query, setQuery] = useState(""); 
    const {listings, setFilters, totalElements} = useListing({autofetch: true});

    const [show, setShow] = useState(false);

    const BASE_URL = "/products/search"


    function handleChange(e) {
      const value = e.target.value;
      setQuery(value);
      setShow(!!value); // se abre si hay texto
    }

    function handleSubmit(e){
      e.preventDefault();
      !! query && 
      navigate(`${BASE_URL}?query=${query}`);
      setFilters({query: query})
      //setToggle(false);
      setShow(false);
      setQuery("");
    }

    function handleFilter(e) {
      e.preventDefault();
      if(window.location.pathname === `${BASE_URL}`){
        if(showParam == 'filter'){
          setSearchParams(prev => ({...prev, show: null}) )
         }else{
          setSearchParams(prev => ({...prev, show: 'filter'} )) 
        }
        return
      }
      navigate(`${BASE_URL}?show=filter`);
    }
    
    
    // Filtro para la lista de coincidencias
    useEffect(() => {
      if (!query) return ;
      setFilters({page:0, query: query})
    }, [listings, query]);


  const [isFocused, setIsFocused] = useState(false);

  const handleClose = () =>{ 
    setSearchParams(prev => ({...prev, show: null}))
    setShow(false);
    setQuery("");
  }

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => {
    setIsFocused(false)
  };




    return (
      <div className="d-flex w-100">
        
        <Form
/*          ref={inputRef}*/
          onSubmit={handleSubmit}
          className={`w-100 bg-white border mx-2 rounded custom-input-group`}
        >
          
          <InputGroup>
            <input
              ref={inputRef}
              onFocus={handleFocus}
              onBlur={handleBlur}
              type="text"
              placeholder="Buscar productos..."
              className={`form-control border-0 no-focus`}
              value={query}
              onChange={handleChange}
              onClick={() => (!query ? setShow(true) : {})}
            />
            {/** FILTER BUTTON */}
            <Button
              style={{opacity: .4}}
              variant="ligth"
              className={`bi bi-sliders border-0 fade-hover`}
              onClick={(e)=> handleFilter(e)} >
            </Button>
            {!(inputRef?.current?.value) &&
                <Button variant="ligth" 
                  style={{opacity: .4}}
                  className={`bi-search border-0 fade-hover`}
                  onClick={(e)=> handleSubmit(e)} >
                </Button>
            }
            {/** SEARCH BUTTON*/}
            { (inputRef?.current?.value) &&
              <Button variant="ligth" 
                style={{opacity: .4, zIndex: 999}}
                className={`bi-x-lg border-0 fade-hover`}
                onClick={handleClose} >
              </Button>
            }
          </InputGroup>
          <Dropdown
            show={show}
            onToggle={(isOpen) => setShow(isOpen)}
            style={{zIndex: 99999 }}
          >
            {/* !! convierte a booleano cualquier expresion */}
            <Dropdown.Menu className={`w-100 position-absolute mt-2`}>
              {listings?.slice(0,6).map((p) => (
                <Dropdown.Item
                  onClick={() => {
                    setShow(false);
                    setQuery("");
                    //setToggle(false);
                  }}
                  className="overflow-hidden text-truncate"
                  as={Link}
                  to={`/products/${p.id}/${p.title}`}
                  key={p.id}
                > 
                  <img src={p.thumbnail} width={45} className="border roudned" />
                  <span className="mx-2">{p.title}</span>
                </Dropdown.Item>
              ))}
                  <Dropdown.Item
                  onClick={() => {
                    setShow(false);
                    setQuery("");
                    //setToggle(false);
                  }}

                  className="text-truncate overflow-hidden mt-2 py-2 border-top"
                  as={Link}
                  to={totalElements != 0 ? `${BASE_URL}?query=${query}` : "#"}
                  key={99}
                >
                  {totalElements != 0 ? "Show all results" : "Not search found" 
                  }
                 
                </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Form>
      </div>
    );
}