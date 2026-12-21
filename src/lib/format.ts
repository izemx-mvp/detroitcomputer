/** "12 720,00 DH" — built by hand so server and client render the exact same string. */
export function formatPrice(value: number, opts: { decimals?: boolean } = {}): string {
  const decimals = opts.decimals ?? true;
  const fixed = Math.abs(value).toFixed(decimals ? 2 : 0);
  const [intPart = "0", decPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const sign = value < 0 ? "-" : "";
  return `${sign}${grouped}${decPart ? `,${decPart}` : ""} DH`;
}

/** Split for display: { int: "12 720", dec: ",00" } */
export function priceParts(value: number): { int: string; dec: string } {
  const [intPart = "0", decPart = "00"] = value.toFixed(2).split(".");
  return { int: intPart.replace(/\B(?=(\d{3})+(?!\d))/g, " "), dec: `,${decPart}` };
}

export function discountPercent(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return `${count} ${count > 1 ? (plural ?? `${singular}s`) : singular}`;
}
