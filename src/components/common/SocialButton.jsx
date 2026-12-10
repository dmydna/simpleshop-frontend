import { useNavigate } from "react-router-dom"

export default function SocialButton(
	{social='image', variant='primary', visibleName=false, to=""}){
	
	const navigate = useNavigate()
	const handleGoTo= (to) => {
		if(!to) return;
		navigate(to)
	}
	return(
 	<div onClick={()=> handleGoTo(to)} className="text-capitalize small fw-medium">
     	<a href={to} target="_blank" rel="noopener noreferrer">
     	<span style={{width: '55px', height: '55px'}} 
     		className={`btn mx-auto d-flex justify-content-center align-items-center bg-${variant} rounded-circle`}>
        	<i className={`bi bi-${social} text-white m-0 p-0 fs-2`}/>
        </span>
    	</a>
       	{visibleName && <p className="text-center my-1">{social}</p>}
    </div>
	)
}