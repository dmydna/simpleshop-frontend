

export default function BadgeSoft({
  variant = "secondary",
  icon,
  children,
  className = "",
  style = {},
}) {
  return (
    <span style={{ display: "inline-block", ...style }} className={className}>
      <small
        style={{ padding: "0pt 5pt" }}
        className={`d-inline-flex justify-content-center align-items-center bg-${variant} bg-opacity-10 text-${variant} rounded-3`}
      >
        {icon && <i className={`me-2 ${icon}`} aria-hidden="true" />}
        {children}
      </small>
    </span>
  );
}