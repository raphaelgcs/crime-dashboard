import { useMemo } from 'react'
import { getCategoryLabel } from '../crimes/categories'
import type { Crime } from '../crimes/crime'
import { countBy, type Count } from '../crimes/countBy'

interface CrimeOverviewProps {
  crimes: Crime[]
}

export function CrimeOverview({ crimes }: CrimeOverviewProps) {
  const byCategory = useMemo(() => countBy(crimes, (crime) => crime.category), [crimes])
  const byOutcome = useMemo(() => countBy(crimes, (crime) => crime.outcome), [crimes])

  return (
    <section className="flex flex-col gap-6">
      <div>
        <p className="text-sm text-neutral-500">Total crimes</p>
        <p className="text-4xl font-semibold tabular-nums">
          {crimes.length.toLocaleString('en-GB')}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <CountList title="By category" counts={byCategory} formatLabel={getCategoryLabel} />
        <CountList title="By outcome" counts={byOutcome} />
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
    <div className="rounded-lg border border-neutral-200 p-4">
      <h2 className="mb-3 text-sm font-medium">{title}</h2>
      <ul className="flex flex-col gap-2.5">
        {counts.map(({ value, count }) => (
          <li key={value} className="flex flex-col gap-1">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-neutral-700">{formatLabel(value)}</span>
              <span className="tabular-nums text-neutral-900">{count.toLocaleString('en-GB')}</span>
            </div>
            <div className="h-1.5 rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-neutral-800"
                style={{ width: `${(count / highestCount) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
