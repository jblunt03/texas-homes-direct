/** Singular or plural bed and bath labels. Use this everywhere a count is shown. */
export function bedWord(n: number): string {
  return n === 1 ? 'Bed' : 'Beds'
}

export function bathWord(n: number): string {
  return n === 1 ? 'Bath' : 'Baths'
}

export function bedLabel(n: number): string {
  return `${n} ${bedWord(n)}`
}

export function bathLabel(n: number): string {
  return `${n} ${bathWord(n)}`
}

export function bedBathLine(beds: number, baths: number): string {
  return `${bedLabel(beds)} • ${bathLabel(baths)}`
}
