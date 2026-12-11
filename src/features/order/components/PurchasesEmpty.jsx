import FallbackEmpty from '@/features/fallback/components/FallbackEmpty.jsx';

export default function PurchasesEmpty(){
	
	return (
	<div className="py-5 h-100 min-vh-80">
		<FallbackEmpty
		    title={"Sin Compras"}
        	ico="bi bi-handbag"
        	variant="success"
        	message={"Puedes consultar tus compras aqui."}
    	/>
    </div>
	)
}