import { useEffect, useState } from 'react';

const protocolNames = {
  'aave-v3': 'Aave V3',
  'compound-v3': 'Compound V3',
  'spark': 'Spark',
};

function App() {
  const [pools, setPools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetch('http://localhost:4000/api/yields')
      .then(r => r.json())
      .then(data => { setPools(data); setLoading(false); });
  }, []);

  const stablecoins = ['ALL', 'USDC', 'USDT', 'DAI'];
  const filtered = filter === 'ALL' ? pools : pools.filter(p => p.symbol === filter);

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Stablecoin Yield Tracker</h1>
      <p style={{ color: '#666' }}>Where to earn the best yield on your stablecoins right now</p>

      <div style={{ marginBottom: 20 }}>
        {stablecoins.map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              marginRight: 8, padding: '6px 16px',
              background: filter === s ? '#1a1a1a' : '#eee',
              color: filter === s ? 'white' : 'black',
              border: 'none', borderRadius: 4, cursor: 'pointer'
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? <p>Loading...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
              <th style={{ padding: 12 }}>Protocol</th>
              <th style={{ padding: 12 }}>Asset</th>
              <th style={{ padding: 12 }}>Chain</th>
              <th style={{ padding: 12 }}>APY</th>
              <th style={{ padding: 12 }}>TVL</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((pool, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: 12 }}>{protocolNames[pool.protocol] || pool.protocol}</td>
                <td style={{ padding: 12 }}>{pool.symbol}</td>
                <td style={{ padding: 12 }}>{pool.chain}</td>
                <td style={{ padding: 12, color: '#16a34a', fontWeight: 'bold' }}>{pool.apy}%</td>
                <td style={{ padding: 12 }}>${(pool.tvl / 1e6).toFixed(0)}M</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
