import ButtonCircle from "@/components/common/ButtonCircle";
import { useUrlState } from "@/hooks/useUrlState";
import MyCartTable from "@f/cart/components/MyCartTable.jsx";
import { Card } from "react-bootstrap";


export const MyCart = ({ children, className, clearCart, cartItems }) => {

    const { setSearchParams } = useUrlState()

    const handleClear = () => {
        setSearchParams(prev => ({...prev, modal:"clear-cart"}))
    }

    return (
        <>

            <Card className={`${className}`}>
                <div className="d-flex align-items-center justify-content-between">

                    <p className="h5 fw-bold">
                      My cart({cartItems.length})
                    </p>

                    <ButtonCircle style={{padding: "4px"}} className="border-0 fade-hover">
                    <i onClick={ handleClear }
                        style={{ fontSize: "xx-large" }} className="bi bi-x"></i>
                    </ButtonCircle>
                </div>
                <hr />
                <MyCartTable content={cartItems} />
            </Card>
        </>)

}
