import { useMemo, useState, type ReactNode } from 'react'
import { getCategoryLabel } from '../crimes/categories'
import type { Crime } from '../crimes/crime'
import { filterCrimes, type CrimeFilters } from '../crimes/filterCrimes'
import { formatMonthLabel } from '../search/months'
import { Pagination } from './Pagination'

const PAGE_SIZE = 50

const cellClassName = 'px-4 py-2.5'

interface CrimeTableProps {
  crimes: Crime[]
}

export function CrimeTable({ crimes }: CrimeTableProps) {
  const [filters, setFilters] = useState<CrimeFilters>({})
  const [page, setPage] = useState(1)

  const filteredCrimes = useMemo(() => filterCrimes(crimes, filters), [crimes, filters])
  const pageCount = Math.max(1, Math.ceil(filteredCrimes.length / PAGE_SIZE))
  const pageCrimes = filteredCrimes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateFilters = (next: CrimeFilters) => {
    setFilters(next)
    setPage(1)
  }

  const activeFilters = [
    { field: 'postcode', label: 'Postcode', value: filters.postcode },
    {
      field: 'category',
      label: 'Crime type',
      value: filters.category && getCategoryLabel(filters.category),
    },
    { field: 'outcome', label: 'Outcome', value: filters.outcome },
  ].filter((filter) => filter.value)

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold">
          Crimes{' '}
          <span className="font-normal text-slate-500 dark:text-slate-400 tabular-nums">
            ({filteredCrimes.length.toLocaleString('en-GB')})
          </span>
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Click a postcode, crime type or outcome to filter.
        </p>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {activeFilters.map(({ field, label, value }) => (
            <button
              key={field}
              type="button"
              onClick={() => updateFilters({ ...filters, [field]: undefined })}
              className="flex cursor-pointer items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent hover:bg-accent/15 dark:bg-accent-soft/15 dark:text-accent-soft dark:hover:bg-accent-soft/25"
            >
              <span className="font-normal opacity-75">{label}:</span>
              {value}
              <span aria-hidden="true" className="opacity-60">
                ×
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => updateFilters({})}
            className="cursor-pointer text-sm text-slate-500 dark:text-slate-400 underline-offset-2 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-3xl text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
            <tr>
              <th className={`${cellClassName} font-medium`}>Postcode</th>
              <th className={`${cellClassName} font-medium`}>Date</th>
              <th className={`${cellClassName} font-medium`}>Street</th>
              <th className={`${cellClassName} font-medium`}>Crime type</th>
              <th className={`${cellClassName} font-medium`}>Outcome</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {pageCrimes.map((crime) => (
              <tr
                key={`${crime.postcode}-${crime.id}`}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
              >
                <td className={`${cellClassName} whitespace-nowrap`}>
                  <FilterButton
                    onClick={() => updateFilters({ ...filters, postcode: crime.postcode })}
                  >
                    {crime.postcode}
                  </FilterButton>
                </td>
                <td
                  className={`${cellClassName} whitespace-nowrap text-slate-600 dark:text-slate-400`}
                >
                  {formatMonthLabel(crime.month)}
                </td>
                <td className={`${cellClassName} text-slate-600 dark:text-slate-400`}>
                  {crime.street}
                </td>
                <td className={cellClassName}>
                  <FilterButton
                    onClick={() => updateFilters({ ...filters, category: crime.category })}
                  >
                    {getCategoryLabel(crime.category)}
                  </FilterButton>
                </td>
                <td className={cellClassName}>
                  <FilterButton
                    onClick={() => updateFilters({ ...filters, outcome: crime.outcome })}
                  >
                    {crime.outcome}
                  </FilterButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
    </section>
  )
}

interface FilterButtonProps {
  onClick: () => void
  children: ReactNode
}

function FilterButton({ onClick, children }: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer text-left underline decoration-slate-300 decoration-dotted underline-offset-4 hover:decoration-current hover:decoration-solid dark:decoration-slate-600"
    >
      {children}
    </button>
  )
}
