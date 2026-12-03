import { CarrouselChunk } from '@/components/common/CarrouselChunk';
import FetchLoader from '@/components/common/FetchLoader';
import ListingCard from '@/features/listing/components/ListingCard.jsx';
import { statsService } from '@/features/stats/services/statsService.js';
import { useFetchTrigger } from '@/hooks/useFetchTrigger.js';
import { useState } from 'react';



// TODO: actualizar filtro 
function TopCarousel({ children, top,maxCols, maxElems, className, imgSize = 180}) {

  const [limit, setLimit] = useState(maxElems);
  const {data, loading, error} = useFetchTrigger({ 
    fetchMethod: statsService.getTop, 
    initialTriggers: {limit:limit, type:top} 
  })

  const [chunkSize, setChunkSize] = useState(maxCols || 4)

  return (

    <FetchLoader
      loading={loading}
      error={error}
    >

        <CarrouselChunk
            title={children}
            className={className + "d-none d-md-block"}
            chunkSize={chunkSize}
            elems={data} >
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

export default TopCarousel;