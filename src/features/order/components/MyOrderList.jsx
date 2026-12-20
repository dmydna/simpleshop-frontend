import { Card } from "react-bootstrap";
import { useOrderDetailContext } from "@f/order/contexts/OrderDetailContext";
import { useEffect, useState } from "react";
import { useUrlState } from "@/hooks/useUrlState";
import OrderTable from "@f/order/components/OrderTable";
import OverlayMenu from "@features/checkout/components/OverlayMenu"
import { useUrlParams } from "@/hooks/useUrlParams";


export const MyOrderList = ({ className }) => {
  const { currentOrder, setShowReview } = useOrderDetailContext();
  const { searchParams, setSearchParams } = useUrlState();
  const [visibleItems, setVisibleItems] = useState([]);
  const [selectedId, setSelectedId] = useState();
  const { id, pageVersion } = useUrlParams();

  useEffect(() => {
    if (currentOrder) {
      setVisibleItems(currentOrder?.items || []);
    }
    if (id) {
      setVisibleItems(
        currentOrder?.items?.filter((item) => id == item.reviewId),
      );
    } else {
      setSelectedId(null);
      setVisibleItems(currentOrder?.items || []);
    }
    if (pageVersion) {
      setSearchParams((prev) => ({ ...prev, id: null }));
    }
  }, [id, selectedId, currentOrder]);

  return (
    <>
      <Card className={"border-0 p-0"}>
        <div className="d-flex align-items-center justify-content-between">
            <p className="h5 fw-bold pt-2">My order</p>
            {/*<OverlayMenu />*/}
        </div>
        <div className="my-2" />
        <OrderTable content={visibleItems} />
      </Card>
    </>
  );
};
