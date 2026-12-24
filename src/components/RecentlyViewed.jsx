import { Link } from 'react-router'
import { useRecent } from '../hooks/useRecent.js'

function RecentlyViewed({ vendors }) {
  const { recent, clearRecent } = useRecent()

  if (recent.length === 0) return null

  return (
    <section style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="section-title">Recently Viewed</h2>
        <button type="button" className="link danger" onClick={clearRecent}>Clear</button>
      </div>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {recent.map((item) => {
          const vendor = vendors.find((v) => v.id === item.vendorId)
          return (
            <Link
              to={`/vendor/${vendor?.id}`}
              key={item.id}
              className="card"
              style={{ padding: '1rem', flex: '1 1 150px', textDecoration: 'none', color: 'inherit' }}
            >
              {item.photoUrl && (
                <img src={item.photoUrl} alt={item.name} className="photo" loading="lazy" />
              )}
              <p style={{ fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>{item.name}</p>
              <p className="muted" style={{ margin: 0 }}>RM{item.price.toFixed(2)}</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default RecentlyViewed