/** Prefix added to the existing message field for a delivered-price request. */
export function deliveredPricePrefix(homeName: string): string {
  return `Delivered price request for ${homeName.trim()}`
}

/** Keep any text the buyer typed after the delivered-price prefix. */
export function withDeliveredPricePrefix(homeName: string, typed: string): string {
  const prefix = deliveredPricePrefix(homeName)
  const rest = typed.trim()
  if (!rest) return prefix
  if (rest === prefix || rest.startsWith(`${prefix}\n`) || rest.startsWith(`${prefix} `)) return rest
  return `${prefix}\n${rest}`
}
