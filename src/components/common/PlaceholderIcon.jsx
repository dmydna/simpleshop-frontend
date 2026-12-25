// TODO[0]

export default function PlaceholderIcon({
	size='40px',
	variant='secondary', 
	opacity='10', 
	className='',
	fontSize='',
	fs,
	icon='bi-image'}){
	
	return (
        <span style={{width: size, height: size}} 
             class={`d-inline-flex justify-content-center 
             align-items-center bg-${variant} bg-opacity-${opacity} 
             rounded-circle ${className}`}>
             <i class={`bi ${icon} ${fs ? `fs-${fs}`: ''} text-${variant}`}></i>
        </span>
	)
}