export function formatPrice(amount, billing) {
  return billing === "monthly" ? `$${amount}/mo` : `$${amount}/yr`;
}
