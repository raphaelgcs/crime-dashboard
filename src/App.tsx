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
    <div className="min-h-svh bg-white text-neutral-900">
      <header className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-lg font-semibold">Crime Dashboard</h1>
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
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
    </div>
  )
}

export default App
