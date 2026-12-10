export default function ButtonCircle({variant="dark", size='35px', className='', children, onClick, style={}}){
	
	return(
	    <div onClick={onClick} style={{width: size, height: size, ...style}} 
	         className={`d-inline-flex pointer border bg-hover rounded-circle 
	         align-items-center justify-content-center ${className}`}>
                  {children}
        </div>
    )          
}
