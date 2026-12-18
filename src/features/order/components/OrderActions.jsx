import ModalParam from "@/components/common/ModalParam";
import CartNavButton from "@/features/cart/components/CartNavButton";
import { useUrlState } from "@/hooks/useUrlState";
import { useNavigate, useParams } from "react-router-dom";
import CancelOrderModal from "./CancelOrderModal";

export default function OrderActions() {
  
  const { hash } = useParams();
  const { setSearchParams } = useUrlState() 
  const navigate = useNavigate()

  const handleCancel = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setSearchParams(prev => ({ ...prev, modal: 'cancel-order' }))
  }

  return (
    <div>
      <div
        style={{ marginTop: "30px" }}
        className="d-flex justify-content-center gap-3 "
      >
        <CartNavButton
          visible={true}
          handle={() => handleCancel()}
          variant="light"
          title="Cancelar"
        />

        <CartNavButton
          visible={true}
          handle={() => navigate(`/checkouts/${hash}?source=${window.location.pathname}?checkout=true`)}
          title="Continuar"
        />

      </div>
      <ModalParam size="md" param="modal=cancel-order">
        {(close) => <CancelOrderModal close={close} />}
      </ModalParam>
    </div>
  );
}