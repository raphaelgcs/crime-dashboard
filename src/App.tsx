import { SearchBar } from './components/SearchBar'
import { toSearchParams } from './search/searchCriteria'
import { useSearchCriteria } from './search/useSearchCriteria'

function App() {
  const [criteria, setCriteria] = useSearchCriteria()

  return (
    <div className="min-h-svh bg-white text-neutral-900">
      <header className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-lg font-semibold">Crime Dashboard</h1>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <SearchBar
          key={toSearchParams(criteria).toString()}
          criteria={criteria}
          onSearch={setCriteria}
        />
      </main>
    </div>
  )
}

export default App
