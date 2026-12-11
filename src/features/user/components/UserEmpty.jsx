import FallbackEmpty from '@/features/fallback/components/FallbackEmpty.jsx';

export default function UserEmpty(){
	
	return (
	<div className="">
		<FallbackEmpty
		    title={"There are no users"}
        	ico="bi-person"
        	variant="danger"
        	message={"add one to get started."}
    	/>
    </div>
	)
}	