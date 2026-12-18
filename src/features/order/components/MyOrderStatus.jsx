import ButtonSoft from "@/components/common/ButtonSoft";
import CartNavButton from "@/features/cart/components/CartNavButton";

export default function MyOrderStatus({status}) {


  return (
    <div className="mt-3">
       <ButtonSoft
        className={"w-100 border-subtle-success border"}
        variant="success"
        border
      >
        <i className="bi bi-check-circle me-2" />
        {status}
      </ButtonSoft>
    </div>

  )
}
