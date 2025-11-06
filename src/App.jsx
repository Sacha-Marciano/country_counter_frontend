import { useState, useEffect, useCallback } from 'react';
import { recordVisit, getStats, clearStats } from './services/api';
import VisitForm from './components/VisitForm';
import StatsDisplay from './components/StatsDisplay';

function App() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // get stats from API
  const fetchStats = useCallback(async () => {
    try {
      const data = await getStats();
      setStats(data);
      setLoading(false);
    } catch (error) {
      setMessage({ type: 'error', text: `Error fetching stats: ${error.message}` });
      setLoading(false);
    }
  }, []);

  // when user submit a visit
  const handleVisitSubmit = async (countryCode) => {
    try {
      const result = await recordVisit(countryCode);
      setMessage({
        type: 'success',
        text: `Visit recorded for ${result.country.toUpperCase()}! Total: ${result.count}`,
      });
      await fetchStats(); // update the stats
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  };

  // clear everything
  const handleClearStats = async () => {
    if (window.confirm('Are you sure you want to clear all statistics?')) {
      try {
        await clearStats();
        setStats({});
        setMessage({ type: 'success', text: 'All statistics cleared!' });
      } catch (error) {
        setMessage({ type: 'error', text: `Error clearing stats: ${error.message}` });
      }
    }
  };

  // refresh every 2 sec
  useEffect(() => {
    fetchStats();

    if (autoRefresh) {
      const interval = setInterval(fetchStats, 2000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, fetchStats]);

  // hide message after 3 seconds
  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timeout);
    }
  }, [message]);

  return (
    <div className="app">
      <header className="header">
        <h1>Country Visit Tracker</h1>
        <p>Track website visits by country</p>
      </header>

      <div className="container">
        {message && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <section className="section">
          <h2>Record Visit</h2>
          <VisitForm onSubmit={handleVisitSubmit} />
        </section>

        <section className="section">
          <h2>Statistics</h2>
          {loading ? (
            <div className="loading">Loading statistics...</div>
          ) : (
            <StatsDisplay stats={stats} />
          )}

          <div className="controls">
            <button onClick={fetchStats} className="btn btn-secondary">
              Refresh Now
            </button>
            <button onClick={handleClearStats} className="btn btn-danger">
              Clear All Stats
            </button>
            <div className="auto-refresh">
              <input
                type="checkbox"
                id="auto-refresh"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
              />
              <label htmlFor="auto-refresh">Auto-refresh (every 2s)</label>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
