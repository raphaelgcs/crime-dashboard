export interface Count {
  value: string
  count: number
}

export function countBy<T>(items: T[], getValue: (item: T) => string): Count[] {
  const counts = new Map<string, number>()

  for (const item of items) {
    const value = getValue(item)
    counts.set(value, (counts.get(value) ?? 0) + 1)
  }

  return [...counts]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count)
}
