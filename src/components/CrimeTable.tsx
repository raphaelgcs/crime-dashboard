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
        <h2 className="text-sm font-medium">
          Crimes{' '}
          <span className="font-normal text-neutral-500 tabular-nums">
            ({filteredCrimes.length.toLocaleString('en-GB')})
          </span>
        </h2>
        <p className="text-sm text-neutral-500">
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
              className="flex cursor-pointer items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-sm hover:bg-neutral-200"
            >
              <span className="text-neutral-500">{label}:</span>
              {value}
              <span aria-hidden="true" className="text-neutral-400">
                ×
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => updateFilters({})}
            className="cursor-pointer text-sm text-neutral-500 underline-offset-2 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-neutral-200">
        <table className="w-full min-w-3xl text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-500">
            <tr>
              <th className={`${cellClassName} font-medium`}>Postcode</th>
              <th className={`${cellClassName} font-medium`}>Date</th>
              <th className={`${cellClassName} font-medium`}>Street</th>
              <th className={`${cellClassName} font-medium`}>Crime type</th>
              <th className={`${cellClassName} font-medium`}>Outcome</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {pageCrimes.map((crime) => (
              <tr key={`${crime.postcode}-${crime.id}`}>
                <td className={`${cellClassName} whitespace-nowrap`}>
                  <FilterButton
                    onClick={() => updateFilters({ ...filters, postcode: crime.postcode })}
                  >
                    {crime.postcode}
                  </FilterButton>
                </td>
                <td className={`${cellClassName} whitespace-nowrap text-neutral-600`}>
                  {formatMonthLabel(crime.month)}
                </td>
                <td className={`${cellClassName} text-neutral-600`}>{crime.street}</td>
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
      className="cursor-pointer text-left underline-offset-2 hover:underline"
    >
      {children}
    </button>
  )
}
