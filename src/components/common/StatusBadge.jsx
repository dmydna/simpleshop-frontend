import BadgeSoft from "./BadgeSoft"


export const classStatus = {
      // ROLES
      "ADMIN" :    {color: "primary",   icon:"bi-check-circle"},
      "CLIENT":    {color: "success",   icon:"bi-person"},
      // STATUS
      "ACTIVE":    {color: "primary",   icon:"bi-eye"},
      "INACTIVE":  {color: "secondary", icon:"bi-eye-slash"},
      "DELETED":   {color: "danger",    icon:"bi-x-circle"},
      "DRAFT":     {color: "dark",      icon:"bi-copyboard"},
      // USER
      "BANNED":    {color: "danger",    icon:"bi-x-circle"},
      // STOCK
      "In Stock":  {color: "success",   icon:"bi-check-circle"},
      "Low Stock": {color: "warning-2",   icon:"bi-exclamation-triangle"},
      "Out of Stock": {color: "danger",    icon:"bi-x-circle"},
      "Out Stock": {color: "danger",    icon:"bi-x-circle"},
      "Pending":   {color: "secondary", icon:"bi-exclamation-circle"}  
}


export default function StatusBadge({status, icon, className, style}){
	
	return (
        <>
            {status &&
            <BadgeSoft
                  style={style}
                  className={className + " text-lowercase"}
                  variant={classStatus[status]?.color}> 
                <i className={icon || classStatus[status]?.icon}/>  
                <span className="ms-1">{status}</span>
            </BadgeSoft>  
            }
        </>
	)
}