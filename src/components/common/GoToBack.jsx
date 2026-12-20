import { useUrlParams } from "@/hooks/useUrlParams"
import { useNavigate } from "react-router-dom"
import ButtonFloat from "./ButtonFloat"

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
            className="text-secondary pointer me-3">
            <ButtonFloat size={40}   
            	className="bg-white border">
                <i className="bi bi-chevron-left" />
            </ButtonFloat>
        </div>}
        </>
	)
}