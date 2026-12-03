import ListingCard from '@/features/listing/components/ListingCard.jsx';
import { useListing } from "@f/listing/hooks/useListing.js";
import { useEffect, useMemo, useState } from 'react';
import { CarrouselChunk } from '../../../components/common/CarrouselChunk';
import FetchLoader from '@/components/common/FetchLoader';


function CarouselGrid({ children, filter, elems, maxCols, className, imgSize = 180, blacklist = [] }) {


  const { listings, setFilters, loading, error } = useListing({ autofetch: true }) //LOCAL


  useEffect(()=>{
    setFilters(filter)
  },[filter])

  const [chunkSize, setChunkSize] = useState(maxCols || 4)

  const visibleListings = useMemo(()=>{
      return listings.filter( (item) => {
        for (let b of blacklist) {
          if (b === item.id) return false
        }
        return true;
    })
  },[listings, blacklist])

  return (

    <FetchLoader
      loading={loading}
      error={error}
    >

        <CarrouselChunk
            title={children}
            className={className}
            chunkSize={chunkSize}
            elems={visibleListings} >
            {(item, className) => (
                <ListingCard
                    className={`border-0 ${className}`}
                    key={item.id}
                    {...item}
                    imgSize={imgSize}
                />
            )}
        </CarrouselChunk>

    </FetchLoader>

        
  );
}

export default CarouselGrid;