
export function formatPrice(value) {
  return (
    "₦" +
    Number(value).toLocaleString("en-NG", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
  );
}