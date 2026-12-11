import FallbackEmpty from '@/features/fallback/components/FallbackEmpty.jsx';

export default function ListingEmpty(){
	
	return (
	<div className="">
		<FallbackEmpty
		    title={"There are no listing"}
        	ico="bi-sticky"
        	variant="primary"
        	message={"add one to get started."}
    	/>
    </div>
	)
}