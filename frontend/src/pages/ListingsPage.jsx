import useListings from '../hooks/useListings.js'
import Pagination from '../components/Pagination.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import PropertyFilters from '../components/PropertyFilters.jsx'
import SortControls from '../components/SortControls.jsx'
import Shell from '../components/Chrome.jsx'
import { Loading, Notice } from '../components/bits.jsx'

export default function ListingsPage() {
  const {
    data,
    error,
    loading,
    sort,
    currentPage,
    hasFilters,
    total,
    totalPages,
    firstShown,
    lastShown,
    search,
    clear,
    changeSort,
    retry,
    goToPage,
  } = useListings()

  return (
    <Shell>
      <div className="lp-page">
        <h1>Property listings</h1>

        <PropertyFilters onSearch={search} onClear={clear} />

        {/* The bar stays mounted while results load, so the sort dropdown keeps keyboard focus. */}
        <div className="lp-bar">
          {!loading && !error && data ? (
            <p className="lp-count num">
              {data.results.length > 0
                ? `Showing ${firstShown.toLocaleString()}-${lastShown.toLocaleString()} of ${total.toLocaleString()} properties`
                : `Showing 0 of ${total.toLocaleString()} properties`}
            </p>
          ) : (
            <span />
          )}
          <SortControls value={sort} onChange={changeSort} />
        </div>

        {loading && <Loading>Loading properties</Loading>}

        {!loading && error && (
          <Notice title="Couldn't load properties." message={error} onRetry={retry} />
        )}

        {!loading && !error && data && (
          <>
            {data.results.length === 0 ? (
              <p className="status" role="status">
                {hasFilters
                  ? 'No properties found. Try widening your price range, lowering beds or baths, or clearing a filter.'
                  : 'No properties found.'}
              </p>
            ) : (
              <div className="grid">
                {data.results.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            )}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
            />
          </>
        )}
      </div>
    </Shell>
  )
}
