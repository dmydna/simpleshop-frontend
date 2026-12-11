import BadgeSoft from "@/components/common/BadgeSoft";
import { useMemo } from "react";

export default function StockBadge({ stock }) {
  const availability = useMemo(() => {
    if (typeof stock !== "number" || Number.isNaN(stock) || stock <= 0) {
      return {
        message: "Out of stock",
        variant: "danger",
        icon: "bi-x-circle",
      };
    }

    if (stock <= 10) {
      return {
        message: stock === 1 ? "Last 1 unit" : `Last ${stock} units`,
        variant: "warning-2",
        icon: "bi-exclamation-triangle",
      };
    }

    return {
      message: "In stock", // o "+10 available" si prefieres mostrar el piso
      variant: "success",
      icon: "bi-check-circle",
    };
  }, [stock]);

  return (
      <BadgeSoft
      	variant={availability.variant}
      >
        <i className={`bi ${availability.icon}`} aria-hidden="true"></i>
        <span className="ms-1 small">{availability.message}</span>
    	</BadgeSoft>
  );
}