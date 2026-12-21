import { useMemo, useState } from "react";
import ButtonFloat from "./ButtonFloat";

/**
 * Muestra el ícono con fill basado en el estado (status).
 * Si está activo (status=true), siempre se ve 'fill'.
 * Si está inactivo, muestra 'fill' solo al hacer hover.
 */
export function SwitchFillButton({onClick, icon, isFill, className, disabled = false}){
  
  const [isHovered, setIsHovered] = useState(false);

  const iconClass =  useMemo(()=>{
     if(isFill) return `bi-${icon}-fill`
     if(isHovered) return `bi-${icon}-fill`
     return `bi-${icon}`
  },[isHovered, isFill, icon])

  return (
      <ButtonFloat
        className={className}
        disabled={disabled}
        onClick={onClick}
        onMouseEnter={()=>{ if(!isFill) setIsHovered(true)} } 
        onMouseLeave={()=>{ if(!isFill) setIsHovered(false) }} 
      >
        <i className={iconClass}></i> 
      </ButtonFloat>
     )
}



/**
 * Muestra el ícono con fill solo cuando se hace hover.
 */
export function HoverFillButton({action, children, icon, disabled}){
  
  const [isHovered, setIsHovered] = useState(false);
  const iconClass = isHovered ? `bi-${icon}-fill` : `bi-${icon}`

  return (
      <ButtonFloat 
          onClick={()=>action?.()} 
          onMouseEnter={()=>setIsHovered(true)} 
          onMouseLeave={()=>setIsHovered(false)} 
          className={`${disabled? 'disabled': ''}`}>
            {children || <i className={iconClass}></i> }
      </ButtonFloat>
     )
}



/**
 * Muestra el ícono con effecto sombreado al hacer hover.
 * (buton no circular)
 */
export function TintedButton({ onClick, size, fs, children, icon, className, style }) {
  return (
    <ButtonFloat
      size={size}
      tint={true}
      style={style}
      onClick={onClick}
      className={`border-0  ${className}`}
    >
      {children || <i className={icon + ` ${fs ? `fs-${fs}` : '' }`} />}
    </ButtonFloat>
  );
}

