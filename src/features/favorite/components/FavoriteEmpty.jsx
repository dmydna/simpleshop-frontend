import FallbackEmpty from '@/features/fallback/components/FallbackEmpty.jsx';

export default function FavoriteEmpty(){
	
	return (
	<div className="py-5 h-100">
		<FallbackEmpty
		    title={"Sin Favoritos"}
        	ico="bi-heart"
        	variant="danger"
        	message={"Tus favoritos se guardan aqui."}
    	/>
    </div>
	)
}