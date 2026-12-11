import { useCart } from "@f/cart/contexts/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import { URL_CART } from "@utils/links"
import BadgeCount from "@common/BadgeCount"
import ButtonCircle from "@/components/common/ButtonCircle";

function CartButton({size}){

    const { cartCount } = useCart();
    const navigate = useNavigate();


    return(
        <ButtonCircle 
            size={size || 45} 
            className="border-0 position-relative" 
            onClick={() =>navigate(URL_CART)}
        >
            <i className={`bi bi-cart3 fs-4`}></i>
            {cartCount != 0 && <BadgeCount quantity={cartCount} /> }
        </ButtonCircle>
    )
}

export default CartButton;