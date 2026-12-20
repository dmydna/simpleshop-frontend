import { IconTint } from "@/components/common/ButtonCollection";
import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useUrlParams } from "@/hooks/useUrlParams";



export default function CardEntity({ variant, ico, title, className ,description, children }) {

	const navigate = useNavigate()
    const {source} = useUrlParams()

    return (
        <Card  className={`border-0 p-0 text-start flex-row ${className}`}>

            <div className="d-block mx-auto position-relative">
 
            <div className="h-100 m-3 pointer" onClick={() => navigate(source)}>
            	<IconTint
            		variant={variant} 
            		icon={ico} 
                /> 	
            	</div>	
        	</div>

            <Card.Body className="rounded mt-2 ps-1 overflow-hidden me-3">
                <Card.Title  className='fs-6 mb-1 text-capitalize'>
                    { title || "entity" }
                </Card.Title>
                <Card.Text className="mb-0 d-inline-block">
                <span style={{whiteSpace: 'nowrap', maxWidth:'100%'}} 
                    className="text-secondary mb-0 small d-inline-block text-truncate">
                    { children }
                    { description || '30 (active)' }
                </span>
                </Card.Text>
            </Card.Body>
        </Card>
    )
}
