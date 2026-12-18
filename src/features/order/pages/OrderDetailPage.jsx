
import { MyOrderDetail } from "@/features/order/components/MyOrderDetail";
import { MyOrderList } from "@/features/order/components/MyOrderList";
import { OrderDetailProvider } from "@/features/order/contexts/OrderDetailContext";
import { useOrder } from "@/features/order/hooks/useOrder";
import { PurchaseLayout } from "@/features/purchase/layout/PurchaseLayout";
import FormReview from "@/features/review/components/FormReview";
import { useUrlState } from "@/hooks/useUrlState";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MyOrderStatus from "../components/MyOrderStatus";
import { useUrlParams } from "@/hooks/useUrlParams";
import OrderActions from "../components/OrderActions";

export default function OrderDetailPage() {
  const { hash } = useParams();
  const { setOrderHash, currentOrder, refreshElem, setCurrentOrder } =
    useOrder();
  const { id, pageVersion, checkout } = useUrlParams();
  const [showReview, setShowReview] = useState(false);
  const { searchParams, setSearchParams } = useUrlState();
  const navigate = useNavigate();

  useEffect(() => {
    if (hash) {
      setOrderHash(hash);
    }
    if (pageVersion) {
      refreshElem();
    }
  }, [hash, pageVersion]);

  const closeReview = () => {
    setSearchParams((prev) => ({ ...prev, id: null }));
  };

  return (
    <OrderDetailProvider
      {...{
        showReview,
        setOrderHash,
        setShowReview,
        currentOrder,
        setCurrentOrder,
      }}
    >
      <PurchaseLayout>
        <PurchaseLayout.Main>
          <MyOrderList />
        </PurchaseLayout.Main>
        <PurchaseLayout.Detail>
          { !id && <MyOrderDetail currentOrder={currentOrder} /> }
          { !id && !(checkout == 'true') && <MyOrderStatus status={currentOrder?.status}  /> }
          { !id &&  (checkout == 'true') && <OrderActions /> }
          { id  && <FormReview close={closeReview} /> }
        </PurchaseLayout.Detail>
      </PurchaseLayout>
    </OrderDetailProvider>
  );
}
