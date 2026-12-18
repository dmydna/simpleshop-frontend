import { Button } from "react-bootstrap";

export default function ButtonSoft({
  className,
	children, 
	onClick=()=>{}, 
	variant="primary",
  form,
	disabled=false, 
  border=false,
	style={},
  type
}){

	return(
      <Button
        type={type}
        form={form}
        disabled={disabled}
        style={style}
        variant={variant}
        className={`p-2 
          bg-${variant} bg-opacity-10   
          text-${variant} text-truncate fw-medium 
          shadow-none rounded 
          ${border ? 'border':'border-0'}
          overflow-hidden ${className}`}
        onClick={onClick}
      > 
        {children}
      </Button>
	)
}