import { useMemo, useState } from "react";
import { Badge } from "react-bootstrap";
import ButtonFloat from "./ButtonFloat";


// TODO[0]: icono tint


export function IconTintyColor({className, ico="bi-image", variant="secondary", fs="3", size=65 }){
	
	return (
			<div className={`${className} text-center text-normalize mb-3 d-flex flex-column`} >
				<div className={`mx-auto d-flex justify-content-center align-items-center bg-${variant} rounded-circle bg-opacity-10`}
					style={{width: size, height: size}}>

					<i className={`bi ${ico} fs-${fs} text-${variant}`}></i>
				
			    </div>
			</div>    	
	)
}



export function IconTint({fsize ,fs=3, size=50, icon="bi-image", variant="secondary"}) {

  return (
        <div className={`my-auto mx-auto hstack bg-${variant} bg-opacity-10 rounded-circle`} 
             style={{ width: size ,height: size }}>
             <i  className={`bi bi ${icon} mx-auto text-${variant} fs-${!fsize && fs}`} 
                style={{ fontSize: fsize }}>
              </i>
        </div>
  );
}


export function IconNotify(
  {count, fsize,variant="secondary", icon="bi-image", detail, top=0, right=0, fs=1}
  ) {
  return (
    <div className="position-relative d-inline-block">
      <i style={{fontSize: fsize}} className={`bi ${icon} fs-${!fsize && fs}`} />
      <Badge style={{ top, right }} className="rounded-pill position-absolute" bg={variant}>{count}</Badge>
      <span className="visually-hidden">{detail|| ''}</span>
    </div>
  );
}

export function TintContainer({children, size=80, variant="secondary"}) {

  return (
        <div className={`vstack mx-auto mb-3 text-secondary bg-${variant} bg-opacity-10 rounded-circle`} 
             style={{ width: size,height: size }}>
             <div className="m-auto">
             {children}
             </div>
        </div>
  );
}


/**
 * Muestra el ícono con fill basado en el estado (status).
 * Si está activo (status=true), siempre se ve 'fill'.
 * Si está inactivo, muestra 'fill' solo al hacer hover.
 */
export function SwitchButton({onClick, icon, on, className, disabled = false}){
  
  const [isHovered, setIsHovered] = useState(false);

  const iconClass =  useMemo(()=>{
     if(on) return `bi-${icon}-fill`
     if(isHovered) return `bi-${icon}-fill`
     return `bi-${icon}`
  },[isHovered, on, icon])

  return (
      <ButtonFloat
        className={className}
        disabled={disabled}
        onClick={onClick}
        onMouseEnter={()=>{ if(!on) setIsHovered(true)} } 
        onMouseLeave={()=>{ if(!on) setIsHovered(false) }} 
      >
        <i className={iconClass}></i> 
      </ButtonFloat>
     )
}



/**
 * Muestra el ícono con fill solo cuando se hace hover.
 */
export function FilledButton({action, children, icon, disabled}){
  
  const [isHovered, setIsHovered] = useState(false);
  const iconClass = isHovered ? `bi-${icon}-fill` : `bi-${icon}`

  return (
      <ButtonFloat 
          onClick={()=>action?.()} 
          onMouseEnter={()=>setIsHovered(true)} 
          onMouseLeave={()=>setIsHovered(false)} 
          className={`${disabled? 'disabled': ''}`}>
            <i className={iconClass}></i> 
            {children}
      </ButtonFloat>
     )
}



/**
 * Muestra el ícono con effecto sombreado al hacer hover.
 * (buton no circular)
 */
export function TintedButton({ action, children, icon, className, style }) {
  const [isHovered, setIsHovered] = useState(false);
  const iconClass = `bi-${icon}`
  return (
    <span
      onClick={action}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        lineHeight: '0px',
        padding: '10px',
        position: 'relative', // Necesario para posicionar el overlay
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: '.5',
        ...style
      }}
      className={`btn ${className || ''}`}
    >
      {/* Overlay oscuro al hacer hover */}
      {isHovered && (
        <span
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            transition: '.5',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.1)', // Color oscuro levemente
            borderRadius: 'inherit', // Si el botón tiene border-radius
            pointerEvents: 'none', // Permite que el clic llegue al span padre
            zIndex: 1
          }}
        />
      )}

      {/* El icono con la clase dinámica */}
      <i className={iconClass} style={{ zIndex: 2, position: 'relative' }}></i>
      
      {/* Contenido secundario (texto, etc.) */}
      {children && <span style={{ zIndex: 2, position: 'relative', marginLeft: '8px' }}>{children}</span>}
    </span>
  );
}

