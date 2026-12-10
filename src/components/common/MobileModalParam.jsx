import ModalParam, { ModalParamHeader, ModalParamParse } from "@/components/common/ModalParam";
import CatalogeFilter from "@/features/listing/components/CatalogeFilter.jsx";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export default function MobileModalParam({children, ...props}) {
	
	const [searchParams] = useSearchParams()

	const showModal = useMemo( () => {
	 	const parse = ModalParamParse(props.param);
	 	const currentParam = searchParams.get(parse.key)
	 	return parse.expectedValues.includes(currentParam)
	},[props]);

	return (
		<>

		{ showModal &&
        
			<style>
			{`
				/* CSS fixes: 
	            permite que cataloge filter pc no aparesca con overlay de modal. */

	            .fade.modal-backdrop.show {
	                display:none!important
	            }

				.modal-backdrop.fade {
	    			opacity: 0;
	    			display: none;
				}
	            body.modal-open {
	              	overflow: auto !important;
	              	padding-right: 0 !important;
	            }

	            @media (max-width: 767.98px)  {  
					.modal-backdrop.fade {
	    				opacity: .5;
					}
	              	.fade.modal-backdrop.show {
	                	display: block!important;
	              	}
	              	body.modal-open {
	                	overflow: hidden!important;
	              	}
	            }
	        `}
	        </style>

		}

		<ModalParam {...props} className={"d-md-none"} size="md" >
				{children}
		</ModalParam>  
		</>
	)
}


