export default function ButtonFloat({
	className='', 
	style={}, 
	variant="dark", 
	size='35px', 
	children, 
	onClick, 
	disabled,
	tint=true,
	onMouseEnter, 
	onMouseLeave}){
	
	const defaultCss = "d-inline-flex pointer border  rounded-circle align-items-center justify-content-center"

	return(
	    <div 
	    	role="button"
	    	onClick={()=>onClick?.()} 
	    	onMouseEnter={()=>onMouseEnter?.()} 
	    	onMouseLeave={()=>onMouseLeave?.()} 
	    	style={{width: size, height: size, ...style}} 
	        className={`${defaultCss} ${tint? 'bg-hover': ''} ${disabled ? 'disabled' : ''} ${className || ''}`}>
                {children}
        </div>
    )          
}
