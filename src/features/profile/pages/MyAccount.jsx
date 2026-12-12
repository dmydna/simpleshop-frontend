import { useNavigate } from "react-router-dom";
import { URL_CHANGE_MAIL, URL_CHANGE_PASSWORD, URL_USER_PICTURE, URL_VERIFY_ACCOUNT } from "@/utils/links";
import ArrowLink from "@/components/common/ArrowLink";
import Header from "@/components/layout/Header";
import { useProfile } from "../hooks/useProfile";


function MyAccount({ children }) {
    const { profile, handleChange, updatePerfil } = useProfile()
    const navigate = useNavigate()

    const handleUpdate = (e) => {
        e.preventDefault()
        // console.log(profile)
        updatePerfil()
    }

    const baseImg = {
        dimension: "100x100"
    }

    return (
        <div className="">

            <Header
                title="Account"
                subtitle="Here you can manage everything related to your account."
            />


            <ArrowLink to={URL_USER_PICTURE}>
               Change profile image 
            </ArrowLink>  

            <ArrowLink to={`${URL_CHANGE_PASSWORD}?source=${window.location.pathname}`}>
               Change password
            </ArrowLink> 
           
            <ArrowLink to={`${URL_CHANGE_MAIL}?source=${window.location.pathname}`}>
               Change email
            </ArrowLink> 

           <ArrowLink to={'#'}>
               Help & Technical assistance 
            </ArrowLink> 

            <ArrowLink variant="danger" to={'#'}>
               Delete account
            </ArrowLink> 



        </div>

    )

}

export default MyAccount;
