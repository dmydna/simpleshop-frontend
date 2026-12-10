import CatalogeFilter from "@/features/listing/components/CatalogeFilter.jsx";
import ListingCard from "@/features/listing/components/ListingCard.jsx";
import { useListingSync } from "@/features/listing/hooks/useCatalogeSync.js";
import { useListing } from "@/features/listing/hooks/useListing.js";
import ListingContextLayout from "@/features/listing/layout/ListingContextLayout.jsx";
import AddToCartButtonToggle from "@/features/cart/components/AddToCartButtonToggle.jsx";
import Pagination from "@features/pagination/components/Pagination.jsx";
import { ListingPlaceholder } from "@features/placeholder/ListingPlaceholder.jsx";

import { Container, Row, Spinner } from "react-bootstrap";
import ListingAvailabilityGate from "../components/ListingDetail/ListingDetailStatus";
import FallbackNotSearchResults from "@features/fallback/components/FallbackNotSearchResults.jsx"

import CatalogeHeader from "@features/listing/components/CatalogeHeader"
import CatalogeFilterModal from "../components/CatalogeFilterModal";


function Cataloge() {
    
  const baseHook = useListing({ autofetch: true, includeTags: true })
  const { listings, totalPages, totalElements } = baseHook;

  // Maneja los parametros de busqueda
  useListingSync({ ...baseHook });

  return (
    <>
      <ListingContextLayout
        {...baseHook}
        placeholder={<ListingPlaceholder />}
      >
        <>
          <Container fluid="xl" className="rounded mt-2 mb-5 pb-5">

            <div className="d-none d-md-block">
              <CatalogeFilter />
            </div>

            <div className="pt-3">
              <CatalogeHeader {...baseHook} />
            </div>
            
            <Row>

              {baseHook?.loading && 
                <div className="p-5 my-5 vh-50 w-100 d-flex justify-content-center">
                  <Spinner variant={"primary"} /> 
                </div>
              }
              {!baseHook?.loading && listings?.map((p) => (
                <ListingCard className={'border m-2 p-2 island'}
                  {...p}
                  key={p.id}
                > 
                  <ListingAvailabilityGate 
                    {...p}
                    className={"text-center my-2 flex-fill"} 
                  >
                    
                    <AddToCartButtonToggle 
                      className={`m-2 ${p.meta.status !== "ACTIVE" ? 'disabled' : ''}`} 
                      variant="success" 
                      product={p} />

                  </ListingAvailabilityGate>  
                </ListingCard>
              ))}
              {!baseHook?.loading && totalElements == 0 &&
                <div className="vh-50">
                  <FallbackNotSearchResults />
                </div>
              }
            </Row>
          </Container>
          {!baseHook?.loading && 
            <Pagination
              className={`container-xl`}
              totalPages={totalPages}
            />}

        <CatalogeFilterModal />    
        </>
      </ListingContextLayout>
    </>
  )
}

export default Cataloge;
