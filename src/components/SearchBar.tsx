import { useState, type SubmitEvent } from 'react'
import { getCurrentMonth } from '../search/months'
import { parsePostcodes } from '../search/parsePostcodes'
import { getMonthRangeError, MAX_POSTCODES, type SearchCriteria } from '../search/searchCriteria'

interface SearchBarProps {
  criteria: SearchCriteria
  onSearch: (criteria: SearchCriteria) => void
}

const labelClassName = 'text-sm font-medium text-slate-700 dark:text-slate-300'
const inputClassName =
  'h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent dark:border-slate-700 dark:bg-slate-950 dark:focus:border-accent-soft dark:focus:ring-accent-soft'

export function SearchBar({ criteria, onSearch }: SearchBarProps) {
  const [postcodesInput, setPostcodesInput] = useState(criteria.postcodes.join(', '))
  const [from, setFrom] = useState(criteria.from)
  const [to, setTo] = useState(criteria.to)

  const postcodes = parsePostcodes(postcodesInput)
  const hasTooManyPostcodes = postcodes.valid.length > MAX_POSTCODES
  const rangeError = getMonthRangeError(from, to)
  const canSearch = postcodes.valid.length > 0 && !hasTooManyPostcodes && rangeError === null
  const currentMonth = getCurrentMonth()

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSearch) return
    onSearch({ postcodes: postcodes.valid, from, to })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5 sm:flex-1">
          <label htmlFor="postcodes" className={labelClassName}>
            Postcodes
          </label>
          <input
            id="postcodes"
            type="text"
            value={postcodesInput}
            onChange={(event) => setPostcodesInput(event.target.value)}
            placeholder="SW1A 1AA, E1 6AN"
            autoComplete="off"
            className={inputClassName}
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="from" className={labelClassName}>
              From
            </label>
            <input
              id="from"
              type="month"
              value={from}
              max={currentMonth}
              onChange={(event) => setFrom(event.target.value)}
              className={inputClassName}
            />
          </div>

          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="to" className={labelClassName}>
              To
            </label>
            <input
              id="to"
              type="month"
              value={to}
              max={currentMonth}
              onChange={(event) => setTo(event.target.value)}
              className={inputClassName}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!canSearch}
          className="h-10 cursor-pointer rounded-md bg-slate-900 dark:bg-slate-100 px-5 text-sm font-medium text-white dark:text-slate-900 hover:bg-slate-700 dark:hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Search
        </button>
      </div>

      {postcodes.invalid.length > 0 && (
        <p className="text-sm text-red-600 dark:text-red-400">
          Not valid postcodes, these will be ignored: {postcodes.invalid.join(', ')}
        </p>
      )}

      {hasTooManyPostcodes && (
        <p className="text-sm text-red-600 dark:text-red-400">
          Search up to {MAX_POSTCODES} postcodes at a time.
        </p>
      )}

      {rangeError && <p className="text-sm text-red-600 dark:text-red-400">{rangeError}</p>}
    </form>
  )
}
