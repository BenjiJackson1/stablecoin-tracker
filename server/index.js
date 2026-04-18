const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/api/yields', async (req, res) => {
  try {
    // DeFiLlama has a completely free, no-auth API
    const response = await fetch('https://yields.llama.fi/pools');
    const data = await response.json();

    // Filter to only stablecoin pools we care about
    const stablecoins = ['USDC', 'USDT', 'DAI', 'USDS'];
    const protocols = ['aave-v3', 'compound-v3', 'spark'];

    const filtered = data.data
      .filter(pool =>
        stablecoins.includes(pool.symbol) &&
        protocols.includes(pool.project)
      )
      .map(pool => ({
        protocol: pool.project,
        symbol: pool.symbol,
        apy: pool.apy.toFixed(2),
        tvl: pool.tvlUsd,
        chain: pool.chain,
      }))
      .sort((a, b) => b.apy - a.apy);

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch yields' });
  }
});

app.listen(4000, () => console.log('Server running on port 4000'));
