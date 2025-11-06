function StatsDisplay({ stats }) {
  // convert to array and sort by visits
  const countriesArray = Object.entries(stats).sort((a, b) => b[1] - a[1]);

  // calculate total visits
  let total = 0;
  for (const [country, count] of countriesArray) {
    total += count;
  }

  // if no data yet
  if (countriesArray.length === 0) {
    return (
      <div className="empty-state">
        <p>No statistics yet</p>
        <p style={{ fontSize: '0.9rem' }}>Record a visit to see data appear here</p>
      </div>
    );
  }

  return (
    <>
      <div className="total-stats">
        <h3>Total Visits</h3>
        <div className="total">{total.toLocaleString()}</div>
        <div style={{ color: '#1e40af', marginTop: '5px' }}>
          Across {countriesArray.length} {countriesArray.length === 1 ? 'country' : 'countries'}
        </div>
      </div>

      <div className="stats-grid">
        {countriesArray.map(([country, count]) => (
          <div key={country} className="stat-card">
            <div className="country">{country}</div>
            <div className="count">{count.toLocaleString()}</div>
            <div className="label">visits</div>
          </div>
        ))}
      </div>
    </>
  );
}

export default StatsDisplay;
