import { CrimeOverview } from './components/CrimeOverview'
import { CrimeTable } from './components/CrimeTable'
import { SearchBar } from './components/SearchBar'
import { SearchStatus } from './components/SearchStatus'
import { useCrimeSearch } from './crimes/useCrimeSearch'
import { toSearchParams } from './search/searchCriteria'
import { useSearchCriteria } from './search/useSearchCriteria'

function App() {
  const [criteria, setCriteria] = useSearchCriteria()
  const crimeSearch = useCrimeSearch(criteria)
  const searchKey = toSearchParams(criteria).toString()
  const hasPostcodes = criteria.postcodes.length > 0
  const hasResults = !crimeSearch.isLoading && crimeSearch.crimes.length > 0

  return (
    <div className="flex min-h-svh flex-col bg-white text-neutral-900">
      <header className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-lg font-semibold">Crime Dashboard</h1>
          <p className="text-sm text-neutral-500">Street-level crime around UK postcodes</p>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6">
        <SearchBar key={searchKey} criteria={criteria} onSearch={setCriteria} />

        {hasPostcodes ? (
          <SearchStatus result={crimeSearch} />
        ) : (
          <p className="text-sm text-neutral-500">Enter one or more postcodes to see crime data.</p>
        )}

        {hasResults && (
          <>
            <CrimeOverview crimes={crimeSearch.crimes} />
            <CrimeTable key={searchKey} crimes={crimeSearch.crimes} />
          </>
        )}
      </main>
      <footer className="border-t border-neutral-200">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-neutral-500">
          Crime data from{' '}
          <a href="https://data.police.uk" className="underline underline-offset-2">
            data.police.uk
          </a>{' '}
          under the Open Government Licence v3.0. Postcode data from{' '}
          <a href="https://www.getthedata.com" className="underline underline-offset-2">
            getthedata.com
          </a>
          , containing OS, Royal Mail and National Statistics data © Crown copyright and database
          right.
        </p>
      </footer>
    </div>
  )
}

export default App
