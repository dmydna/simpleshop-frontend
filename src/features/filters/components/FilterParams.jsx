import InputSelectParam from "@features/filters/components/InputSelectParam"
import BadgeParams from "@features/filters/components/BadgeParams"
import { useSearchParams } from "react-router-dom";
import { Button } from 'react-bootstrap';
import ButtonCircle from "@/components/common/ButtonCircle";


function FilterParams({children, close, badgeParams = false, className}){
	
	const [searchParams, setSearchParams] = useSearchParams();
	const allParams = searchParams.toString();
	const clearParams = () => setSearchParams(new URLSearchParams() ) ;

	
	return (
		<div className={className}>

			<div className="d-flex justify-content-between mb-4">
				<p style={{ lineHeight: '1.25rem' }} 
					className="small mb-0 fw-medium p-1">
					Filter by
				</p>
				<div className='d-flex gap-3'>
					{close && (
						<ButtonCircle className="border-0" onClick={close}>
							<i className="bi-x-lg "/>
						</ButtonCircle>	
					)}
				</div>	
			</div>


			{children}




			<div className={`my-3 ${!allParams ? '': 'border-top'}`}>
				
				<BadgeParams blacklist = {['page', 'modal', 'redirect_url', 'source', 'query','tableVersion']} />
			
					{!close && allParams && (
					<div className="w-100 mt-3 text-center">	
						<small style={{ lineHeight: '1.25rem'}} 
							  className="
							  btn bg-primary bg-opacity-10 text-primary w-100 p-2" onClick={clearParams}>
							<i className="bi bi-x-circle"/>
							<span className="mx-2">clear filters</span>
						</small>
					</div>	
				    )}


			</div>
			
			{close && (
				<div className='d-flex justify-content-center gap-3'>
					<span onClick={clearParams}
						className="btn  bg-primary bg-opacity-10  text-primary rounded-3" >
						<i className='bi bi-x-circle me-2'> </i>
						<span> clear filters </span>
					</span>
				</div>
			)}

		</div>                
		)
}



export default FilterParams;