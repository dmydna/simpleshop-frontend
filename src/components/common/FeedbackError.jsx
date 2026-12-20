import ErrorLogs from "@/features/fallback/components/ErrorLogs";
import { useUrlParams } from "@/hooks/useUrlParams";
import { useUrlState } from "@/hooks/useUrlState";
import React, { useState } from "react";
import ModalParam, { ModalParamHeader } from "./ModalParam";



function FeedbackError({ error, detailedMessage }) {

	const [showDetails, setShowDetails] = useState(false);
	const {setSearchParams} = useUrlState()
	const {show} = useUrlParams()

	const toggleDetails = () => setSearchParams(prev => ({...prev, show: show ? null : "logs" }) );


	return (
		<>

			<div className="mb-3 position-relative">
				<ModalParam size="md" param={"show=logs"}>
					<div className="py-3">
						<div className="px-3">
							<ModalParamHeader><p className="h5 mb-0">Error logs</p></ModalParamHeader>
						</div>	
				 		<ErrorLogs error={error} message={detailedMessage} />
				 	</div>
				</ModalParam>
			</div>
			<button 
					onClick={toggleDetails}	
					className='btn mx-3 text-dark btn-sm small rounded-3 fw-medium bg-dark bg-opacity-10'
				>
					<i className="bi bi-exclamation-circle me-2"/>
					{showDetails ? "ocultar logs" : "ver logs"}
			</button>
	</>
	)
}


export default FeedbackError;