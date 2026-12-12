import { useUrlParams } from "@/hooks/useUrlParams"
import { useNavigate } from "react-router-dom"
import ButtonCircle from "./ButtonCircle"

export default function GoToBack({style}){

	const { source } = useUrlParams()
	const navigate = useNavigate()

	const handleclick = () => {
		navigate(source)
	}



	return(
		<>
		{ source &&
        <div onClick={()=>handleclick(source)} 
            className="mb-2 text-secondary pointer me-3">
            <ButtonCircle size={40}   
            	className="bg-white border">
                <i className="bi bi-chevron-left" />
            </ButtonCircle>
        </div>}
        </>
	)
}