import StarRating from "@/components/common/StarRating.jsx";
import { useAuthContext } from "@/features/auth/contexts/AuthContext.jsx";
import AdminFloatButton from "@/features/listing/components/Button/AdminFloatButton.jsx";
import { useCart } from "@f/cart/contexts/CartContext.jsx";
import { Card, InputGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import ListingAvailabilityGate from "@/features/listing/components/ListingDetail/ListingDetailStatus"
import BadgeSoft from "@/components/common/BadgeSoft";
import AddToCartButtonToggle from "@/features/cart/components/AddToCartButtonToggle";
import StockBadge from "../StockBadge";
import BuyNowButton from "@features/listing/components/ListingDetail/BuyNowButton";


export default function ListingBuyCard({ className, ...item }) {

  const { addToCart, cartItems } = useCart()
  const navigate = useNavigate()
  const { isAdmin } = useAuthContext();

  const handleClick = () => {
    navigate("/cart/buy");
    const finded = cartItems.find(i => i.id == item.id)
    if(!finded){
     addToCart({ ...item })
    }
  }

  return (
    <Card className={`${className}`}>

      <div style={{margin:'-12px 0px 12px' }} className="d-flex
        justify-content-between
        flex-wrap flex-fill">
        <div className="mt-2">
          <StarRating value={item.rating} size={20} /> {/* 17 */}
        </div>
        <AdminFloatButton className="bg-white d-flex"
        style={{ scale: '.9', height: '38px', zIndex: 10 ,marginRight: '-12px' }} item={item} />
      </div>

      <Card.Body className="p-0">

          <p style={{height: '40px', marginTop: '-15px',overflowX: 'auto'}}  
            className="mb-1 w-100 d-flex align-items-center gap-1 flex-nowrap">
            <StockBadge  stock={item?.stock} />
            <BadgeSoft 
              variant={"primary"}
              style={{minWidth: '120px'}}
              className={"mx-2 d-inline-block"}
              >
              <i className="bi-truck"/>
              <span className="ms-1 small">Free Shipping</span>
            </BadgeSoft>
          </p>

        <div className="d-flex justify-content-between w-100">
          <Card.Title>
            {item.title}
          </Card.Title>
        </div>

        <Card.Text className="h3 mb-3">$ {(Number(item?.price) || 0).toFixed(2) || '...'}

          <span className="mx-2 text-success fw-medium fs-6">
            {item?.discountPercentage ? item.discountPercentage + '% OFF' : ''}
          </span>
          
        </Card.Text>
        <Card.Text className="small text-primary fw-medium m-2 mb-4">
          <i className="bi bi-clock me-2"/>
          {item.shippingInformation || '...'}
        </Card.Text>

      </Card.Body>
      <InputGroup className="w-100 align-items-center gap-2 flex-wrap">

          <ListingAvailabilityGate  
            className={"text-center my-2 flex-fill"} 
            {...item} 
            showNotice>

              <AddToCartButtonToggle
                className={`m-2 ${item?.meta?.status !== "ACTIVE" ? 'disabled' : ''}`} 
                variant="primary" 
                product={item} />

              <BuyNowButton
                className={`m-0 my-2 w-100 ${item?.stock ? '': 'disabled'} p-2 fw-medium`}
                variante='primary'
                handle={handleClick}
              />
              
          </ListingAvailabilityGate>

      </InputGroup>
    </Card>
  );
}
