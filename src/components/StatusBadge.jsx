
const STATUS = {
  new: { label: "Order received", className: "bg-secondary" },
  sent_to_supplier: { label: "Processing", className: "bg-info text-dark" },
  shipped: { label: "Shipped", className: "bg-primary" },
  delivered: { label: "Delivered", className: "bg-success" },
  cancelled: { label: "Cancelled", className: "bg-danger" },
};

export default function StatusBadge({ status }) {
  const info = STATUS[status] || { label: status, className: "bg-secondary" };
  return <span className={`badge ${info.className}`}>{info.label}</span>;
}