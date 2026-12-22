/** Rounded, for reading at a glance: ₱1.92 billion, ₱28.0 million, ₱949,153. */
export function shortPeso(amount: number) {
  if (amount >= 999_950_000) return `₱${(amount / 1e9).toFixed(2)} billion`;
  if (amount >= 999_950) return `₱${(amount / 1e6).toFixed(1)} million`;
  return `₱${Math.round(amount).toLocaleString('en-US')}`;
}

/** To the centavo, as on the contract. */
export const exactPeso = (amount: number) =>
  `₱${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
