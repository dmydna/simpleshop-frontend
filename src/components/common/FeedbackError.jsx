import ErrorLogs from "@/features/fallback/components/ErrorLogs";
import React, { useState } from "react";



function FeedbackError({ error, detailedMessage }) {

	const [showDetails, setShowDetails] = useState(false);

	const toggleDetails = () => setShowDetails(!showDetails);

	return (
		<>

			<div className="mb-3">
				{showDetails && ( <ErrorLogs error={error} message={detailedMessage} />)}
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