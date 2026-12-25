import { useCart } from "@f/cart/contexts/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import { URL_CART } from "@utils/links"
import BadgeCount from "@common/BadgeCount"
import ButtonFloat from "@/components/common/ButtonFloat";
import { TintedButton } from "@/components/common/ButtonFloatCollection";

function CartButton({size}){

    const { cartCount } = useCart();
    const navigate = useNavigate();


    return(
        <TintedButton 
            size={size || 45} 
            className="border-0 position-relative" 
            onClick={() =>navigate(URL_CART)}
        >
            <i className={`bi bi-cart3 fs-4`}></i>
            {cartCount != 0 && <BadgeCount quantity={cartCount} /> }
        </TintedButton>
    )
}

export default CartButton;