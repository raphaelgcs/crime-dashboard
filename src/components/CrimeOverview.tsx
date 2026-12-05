import { useMemo } from 'react'
import { getCategoryLabel } from '../crimes/categories'
import type { Crime } from '../crimes/crime'
import { countBy, type Count } from '../crimes/countBy'
import { formatMonthLabel } from '../search/months'

interface CrimeOverviewProps {
  crimes: Crime[]
  from: string
  to: string
}

const listFormat = new Intl.ListFormat('en-GB', { type: 'conjunction' })

function describePeriod(from: string, to: string): string {
  return from === to
    ? `in ${formatMonthLabel(from)}`
    : `from ${formatMonthLabel(from)} to ${formatMonthLabel(to)}`
}

export function CrimeOverview({ crimes, from, to }: CrimeOverviewProps) {
  const byCategory = useMemo(() => countBy(crimes, (crime) => crime.category), [crimes])
  const byOutcome = useMemo(() => countBy(crimes, (crime) => crime.outcome), [crimes])
  const postcodes = useMemo(() => [...new Set(crimes.map((crime) => crime.postcode))], [crimes])

  return (
    <section className="flex flex-col gap-6">
      <div>
        <p className="text-5xl font-semibold tracking-tight tabular-nums">
          {crimes.length.toLocaleString('en-GB')}
        </p>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          {crimes.length === 1 ? 'crime' : 'crimes'} recorded near {listFormat.format(postcodes)}{' '}
          {describePeriod(from, to)}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <CountList title="Crime type" counts={byCategory} formatLabel={getCategoryLabel} />
        <CountList title="Outcome" counts={byOutcome} />
      </div>
    </section>
  )
}

interface CountListProps {
  title: string
  counts: Count[]
  formatLabel?: (value: string) => string
}

function CountList({ title, counts, formatLabel = (value) => value }: CountListProps) {
  const highestCount = counts[0]?.count ?? 0

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      <ul className="flex flex-col gap-3">
        {counts.map(({ value, count }) => (
          <li key={value} className="flex flex-col gap-1.5">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-slate-700 dark:text-slate-300">{formatLabel(value)}</span>
              <span className="font-medium tabular-nums">{count.toLocaleString('en-GB')}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-accent dark:bg-accent-soft"
                style={{ width: `${(count / highestCount) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
