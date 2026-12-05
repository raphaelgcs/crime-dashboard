const MONTH_PATTERN = /^[12]\d{3}-(0[1-9]|1[0-2])$/

export function isValidMonth(value: string): boolean {
  return MONTH_PATTERN.test(value)
}

function formatMonth(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

export function getCurrentMonth(): string {
  return formatMonth(new Date())
}

export function addMonths(month: string, amount: number): string {
  const [year, monthNumber] = month.split('-').map(Number)
  return formatMonth(new Date(year, monthNumber - 1 + amount))
}

export function getMonthsInRange(from: string, to: string): string[] {
  const months: string[] = []
  for (let month = from; month <= to; month = addMonths(month, 1)) {
    months.push(month)
  }
  return months
}

const monthLabelFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' })

export function formatMonthLabel(month: string): string {
  const [year, monthNumber] = month.split('-').map(Number)
  return monthLabelFormat.format(new Date(year, monthNumber - 1))
}
