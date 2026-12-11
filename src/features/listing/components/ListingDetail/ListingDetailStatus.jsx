import AlertSoft from "@/components/common/AlertSoft";

const STATUS_CONFIG = {
  INACTIVE: {
    variant: undefined,
    label: "Listing unavailable",
    notice: "* This listing is currently unavailable",
    spanClass: "m-1",
  },
  DRAFT: {
    variant: undefined,
    label: "Not published",
    notice: "* This listing isn't published yet",
    spanClass: "m-1",
  },
  DELETED: {
    variant: "danger",
    label: "Listing removed",
    notice: "* This listing is no longer available",
    spanClass: "m-1",
  },
};

export default function ListingAvailabilityGate({
  showNotice = false,
  stock,
  meta,
  className,
  children,
}) {
  const normalizedStatus = meta?.status?.toString().trim().toUpperCase();
  const statusConfig = normalizedStatus ? STATUS_CONFIG[normalizedStatus] : null;

  if (statusConfig) {
    return (
      <div className={className}>
        <AlertSoft variant={statusConfig.variant}>
          <i className="bi bi-info-circle me-2 fs-5"></i>
          <span className={statusConfig.spanClass}>{statusConfig.label}</span>
        </AlertSoft>
        {showNotice && (
          <small className="small text-center text-secondary text-uppercase my-2 w-100 d-block">
            {statusConfig.notice}
          </small>
        )}
      </div>
    );
  }

  if (stock !== undefined && stock <= 0) {
    return (
      <div className={className}>
        <AlertSoft variant="dark">
          <i className="bi bi-info-circle me-2 fs-5"></i>
          <span>Unavailable</span>
        </AlertSoft>
        {showNotice && (
          <small className="small text-center text-secondary text-uppercase my-2 w-100 d-block">
            * This listing is currently out of stock
          </small>
        )}
      </div>
    );
  }

  return <div className={className}>{children}</div>;
}
