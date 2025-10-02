import { useState, useEffect } from 'react'
import { ethers } from 'ethers'

const CONTRACT_ADDRESS = '0x3D8De2448d10223505d1eB15dB234ecc3AAC2ac5'
const AURORA_TESTNET_RPC = 'https://testnet.aurora.dev'

const CONTRACT_ABI = [
  'function getPrice(string memory key) public view returns (uint128 price, uint128 timestamp)',
  'function getFormattedPrice(string memory key) public view returns (uint256 dollars, uint256 cents)',
  'function isPriceFresh(string memory key) public view returns (bool isFresh, uint256 age)'
]

const ASSETS = [
  'BTC/USD',
  'ETH/USD',
  'USDC/USD',
  'DIA/USD',
  'USDT/USD',
  'DAI/USD',
  'NEAR/USD',
  'AURORA/USD'
]

interface PriceData {
  asset: string
  price: string
  rawPrice: string
  timestamp: number
  isFresh: boolean
  ageInDays: number
  lastUpdate: string
  loading: boolean
  error: string | null
}

export default function Home() {
  const [prices, setPrices] = useState<Record<string, PriceData>>({})
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchPrices = async () => {
    try {
      const provider = new ethers.JsonRpcProvider(AURORA_TESTNET_RPC)
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider)

      const priceData: Record<string, PriceData> = {}

      for (const asset of ASSETS) {
        try {
          // Fetch all data in parallel
          const [priceResult, freshnessResult] = await Promise.all([
            contract.getPrice(asset),
            contract.isPriceFresh(asset)
          ])

          const [rawPrice, timestamp] = priceResult
          const [isFresh, ageInSeconds] = freshnessResult

          // Calculate age in days
          const ageInDays = Math.floor(Number(ageInSeconds) / 86400)

          // Format price (8 decimals)
          const priceNum = Number(rawPrice) / 100000000
          const formattedPrice = `$${priceNum.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 8
          })}`

          // Format timestamp
          const date = new Date(Number(timestamp) * 1000)
          const lastUpdate = date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })

          priceData[asset] = {
            asset,
            price: formattedPrice,
            rawPrice: rawPrice.toString(),
            timestamp: Number(timestamp),
            isFresh,
            ageInDays,
            lastUpdate,
            loading: false,
            error: null
          }
        } catch (error: any) {
          priceData[asset] = {
            asset,
            price: 'N/A',
            rawPrice: '0',
            timestamp: 0,
            isFresh: false,
            ageInDays: 0,
            lastUpdate: 'Never',
            loading: false,
            error: error.message
          }
        }
      }

      setPrices(priceData)
      setLoading(false)
      setRefreshing(false)
    } catch (error) {
      console.error('Error fetching prices:', error)
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleRefresh = () => {
    setRefreshing(true)
    fetchPrices()
  }

  useEffect(() => {
    fetchPrices()
  }, [])

  if (loading) {
    return (
      <div className="loading">
        <div>Loading DIA Oracle Prices...</div>
        <div style={{ fontSize: '1rem', marginTop: '10px' }}>Fetching real-time data from Aurora Testnet</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <h1>DIA Oracle Price Feed</h1>
        <p>Real-time cryptocurrency prices from DIA Oracle</p>
        <div className="network-badge">Aurora Testnet</div>
      </div>

      <div className="contract-info">
        <h2>Contract Information</h2>
        <div className="info-row">
          <span className="info-label">Network:</span>
          <span className="info-value">Aurora Testnet</span>
        </div>
        <div className="info-row">
          <span className="info-label">Contract Address:</span>
          <span className="info-value">
            <a
              href={`https://testnet.aurorascan.dev/address/${CONTRACT_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONTRACT_ADDRESS}
            </a>
          </span>
        </div>
        <div className="info-row">
          <span className="info-label">DIA Oracle:</span>
          <span className="info-value">
            <a
              href="https://testnet.aurorascan.dev/address/0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f"
              target="_blank"
              rel="noopener noreferrer"
            >
              0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f
            </a>
          </span>
        </div>
        <div className="info-row">
          <span className="info-label">Data Source:</span>
          <span className="info-value">100% Real DIA Oracle Data (No Mocks/Fallbacks)</span>
        </div>
      </div>

      <button
        className="refresh-button"
        onClick={handleRefresh}
        disabled={refreshing}
      >
        {refreshing ? 'Refreshing...' : '🔄 Refresh Prices'}
      </button>

      <div className="price-grid">
        {ASSETS.map(asset => {
          const data = prices[asset]
          if (!data) return null

          return (
            <div key={asset} className={`price-card ${data.isFresh ? 'fresh' : 'stale'}`}>
              <div className="token-header">
                <div className="token-name">{asset}</div>
                <div className={`freshness-badge ${data.isFresh ? 'fresh' : 'stale'}`}>
                  {data.isFresh ? '✓ Fresh' : '⚠ Stale'}
                </div>
              </div>

              {data.error ? (
                <div className="error">
                  <strong>Error loading price</strong>
                  <p>{data.error}</p>
                </div>
              ) : (
                <>
                  <div className="price-display">{data.price}</div>

                  <div className="price-meta">
                    <strong>Raw Value:</strong> {data.rawPrice} (÷100,000,000)
                  </div>

                  <div className="price-meta">
                    <strong>Last Updated:</strong> {data.lastUpdate}
                  </div>

                  <div className="price-meta">
                    <strong>Data Age:</strong> {data.ageInDays} days old
                  </div>

                  {!data.isFresh && (
                    <div className="warning-box">
                      <strong>⚠️ Stale Data Warning</strong>
                      <p>
                        This price has not been updated by DIA Oracle since{' '}
                        <strong>{data.lastUpdate}</strong> ({data.ageInDays} days ago).
                        This is a testnet oracle with limited update frequency.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>

      <div className="disclaimer">
        <h3>⚠️ Important Notice</h3>
        <p>
          This dApp displays 100% real data from DIA Oracle on Aurora Testnet.
          No mock data or fallbacks are used. Some price feeds may be stale as this is a
          demo/testnet oracle. For production use, apply for DIA's Oracle Grant Program
          to get regularly updated price feeds.
        </p>
      </div>
    </div>
  )
}
