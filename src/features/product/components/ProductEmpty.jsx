import FallbackEmpty from '@/features/fallback/components/FallbackEmpty.jsx';

export default function ProductEmpty(){
	
	return (
	<div className="">
		<FallbackEmpty
		    title={"There are no products"}
        	ico="bi-box-seam"
        	variant="success"
        	message={"add one to get started."}
    	/>
    </div>
	)
}