import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import PropertyImageCarousel from './PropertyImageCarousel.jsx'
import {
  formatBaths,
  formatBeds,
  formatLocation,
  formatOpenHouse,
  formatSqft,
  formatType,
  usd,
} from '../utils/format.js'

/** The one listing card, used by the home rail, both search pages and /listings. */
export default function PropertyCard({ property, base = '' }) {
  const { id, price, beds, baths, sqft, forRent, photos, nextOpen, type } = property
  const address = formatLocation(property)
  const stats = [formatBeds(beds), formatBaths(baths), formatSqft(sqft)].filter(Boolean)
  const open = formatOpenHouse(nextOpen)
  const kind = formatType(type)

  return (
    <Link className="listing" to={`${base}/property/${id}`}>
      <div className="listing__frame">
        <PropertyImageCarousel photos={photos} alt={address} />
        {open && <span className="openhouse">Open {open}</span>}
      </div>
      <div className="listing__body">
        <div className="listing__price num">
          {Number(price) > 0 ? usd(price) : 'Price unavailable'}
          {forRent && Number(price) > 0 && <small>/mo</small>}
        </div>
        {stats.length > 0 && (
          <div className="facts num">
            {stats.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        )}
        <div className="listing__addr">{address}</div>
        <div className="listing__source">
          {kind ? `${kind}, listed by CRMLS` : 'Listed by CRMLS'}
        </div>
      </div>
    </Link>
  )
}

const numeric = PropTypes.oneOfType([PropTypes.number, PropTypes.string])

PropertyCard.propTypes = {
  /** One row from /api/properties. Most fields can be null or 0 in the source data. */
  property: PropTypes.shape({
    id: numeric.isRequired,
    price: numeric,
    beds: numeric,
    baths: numeric,
    sqft: numeric,
    forRent: PropTypes.bool,
    // A JSON array string or an already-parsed array of image URLs.
    photos: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]),
    nextOpen: PropTypes.string,
    type: PropTypes.string,
    address: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: numeric,
  }).isRequired,
  /** URL prefix that keeps links inside the current style tree ('' or '/redfin'). */
  base: PropTypes.string,
}
