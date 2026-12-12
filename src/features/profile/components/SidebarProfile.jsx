import { useNavigate } from "react-router-dom";
import { 
  URL_DASHBOARD, 
  URL_USER_ACCOUNT, 
  URL_USER_FAVORITE, 
  URL_USER_PROFILE, 
  URL_USER_PURCHASES 
} from "@/utils/links";



export const SidebarItem = ({onClick, icon, title}) => {

    return (
        <div
            className={`bg-hover px-2 py-1 rounded-2 w-100`} 
            onClick={onClick}>
            <i className={`bi ${icon} fs-5 ps-0 p-2`} />
            <span> {title} </span>     
        </div>  
    )
}

export default function SidebarProfile({ role }) {

    const navigate = useNavigate()

    return (
            <ul className="list-group list-group-flush">
 

                {role === 'ADMIN' && (
                    <SidebarItem
                        icon={"bi-gear"}
                        title="Dashboard"
                        onClick={() => navigate(URL_DASHBOARD)}
                    />
                )}

                <SidebarItem
                    icon={"bi-person-check"}
                    title="Profile"
                    onClick={() => navigate(URL_USER_PROFILE)}
                />

                <SidebarItem
                    icon={"bi-person"}
                    title="Account"
                    onClick={() => navigate(URL_USER_ACCOUNT)}
                />

                <SidebarItem
                    icon={"bi-handbag"}
                    title="Purchases"
                    onClick={() => navigate(URL_USER_PURCHASES)}
                />

                <SidebarItem
                    icon={"bi-heart"}
                    title="Favorites"
                    onClick={() => navigate(URL_USER_FAVORITE)}
                />
                
            </ul>

    )
}
