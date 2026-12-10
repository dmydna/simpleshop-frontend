import MobileModalParam from "@/components/common/MobileModalParam";
import { ModalParamHeader } from "@/components/common/ModalParam";
import CatalogeFilter from "@/features/listing/components/CatalogeFilter.jsx";

export default function CatalogeFilterModal() {
	
	return (
		<MobileModalParam param='show=filter'>
			<div className="p-3">
				<ModalParamHeader close={true}>filter</ModalParamHeader>
				<CatalogeFilter />
			</div>
		</MobileModalParam> 
	)
}