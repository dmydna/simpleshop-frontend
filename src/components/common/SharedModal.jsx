import { BASE_URL } from "@/utils/api";
import CopyButton from "./CopyButton";
import ModalParam, { ModalParamHeader } from "./ModalParam";
import SocialButton from "@common/SocialButton"
import { useParams } from "react-router-dom";
import { modalQuery } from "@/utils/enums";
import { buildShareLinks } from "@/utils/links";


export default function SharedModal() {


	const { hash } = useParams()

	const BASE_URL = `${window.location.origin}/p/${hash}`

	const SHARE_URL = buildShareLinks(BASE_URL);

	return (
		<ModalParam size="md" param="modal=shared">
					<div className="p-3">

						<ModalParamHeader x> Share </ModalParamHeader>

						<div style={{maxWidth: '360px'}} className="mx-auto d-flex flex-wrap justify-content-between mb-3">

							<SocialButton 
								social="facebook" 
								visibleName 
								to={SHARE_URL.facebook}
							/>

							<SocialButton 
								variant="success" 
								social="whatsapp"
								to={SHARE_URL.whatsapp}
								visibleName />

							<SocialButton 
								social="telegram" 
								visibleName 
								to={SHARE_URL.telegram}
							/>

							<SocialButton variant="dark" social="discord" visibleName />
                	
						</div>

						<div 
							className="bg-tint d-flex border justify-content-center align-items-center rounded-3 my-2 px-2 ">

							<span style={{ overflowX: 'auto' }} 
								className="text-nowrap text-secondary flex-fill ">
								{window.location.origin}/p/{hash}
							</span>	
							<CopyButton showMessage={false} value={`${window.location.origin}/p/${hash}`} className={"text-center"} style={{ width: '40px' }} />

						</div>
					</div>
			</ModalParam>   
	)
}