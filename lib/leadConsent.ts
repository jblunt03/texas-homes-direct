export const CONSENT_TRANSACTIONAL =
  'I agree to receive text messages from Texas Mobile Home Co about my inquiry, including home availability, pricing, and appointment updates, at the phone number I provided. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.'

export const CONSENT_MARKETING =
  'I agree to receive marketing text messages from Texas Mobile Home Co, including new listings and special offers, at the phone number I provided. Messages may be sent using automated technology. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.'

export const LEAD_SOURCE = 'TMHC website'

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

export function formatPhoneDisplay(value: string): string {
  let digits = digitsOnly(value)
  if (digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1)
  digits = digits.slice(0, 10)
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

export function toE164(value: string): string | null {
  const digits = digitsOnly(value)
  if (digits.length === 10) return `+1${digits}`
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`
  return null
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}
