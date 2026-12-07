import { Button } from "react-bootstrap";

export default function AlertSoft({
	children, 
	variant="primary",
	style={}}
){

	return(
      <div
        style={style}
        className={`p-2 w-100 
          text-center
          p-2
          bg-${variant} 
          bg-opacity-10   
          text-${variant} 
          text-truncate 
          fw-medium 
          shadow-none 
          border-0 
          rounded 
          overflow-hidden`}
      > 
          {children}
      </div>
	)
}