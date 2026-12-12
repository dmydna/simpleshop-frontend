import { Button } from "react-bootstrap";

export default function ButtonSoft({
	children, 
	onClick=()=>{}, 
	variant="primary",
  form,
	disabled=false, 
	style={},
  type
}){

	return(
      <Button
        type={type}
        form={form}
        disabled={disabled}
        style={style}
        className={`p-2 w-100 
          bg-${variant} bg-opacity-10   
          text-${variant} text-truncate fw-medium 
          shadow-none border-0 rounded 
          overflow-hidden`}
        onClick={onClick}
      > 
        {children}
      </Button>
	)
}