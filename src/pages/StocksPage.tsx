import React, { useEffect, useState, useRef, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { watchlist } from '../data/watchlist';
import { fetchAllQuotes, StockQuote } from '../services/stockService';
import { AmbientSphere } from '../components/AmbientSphere';

/* ── Animations ── */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

/* ── Styled Components ── */
const PageWrapper = styled.main`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: calc(100svh - 190px);
  padding: 100px 32px 40px;
  color: #151519;
  background: #ffffff;

  @media (max-width: 640px) {
    padding: 92px 20px 52px;
  }

  @media (prefers-reduced-motion: reduce) {
    && *,
    && *::after {
      animation: none;
      transition: none;
    }
  }
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1100px;
  margin: 0 auto;
`;

const TitleBar = styled.div`
  text-align: center;
  margin-bottom: 22px;
`;

const Title = styled.h1`
  font-size: clamp(32px, 6vw, 42px);
  font-weight: 700;
  letter-spacing: -1px;
  color: #151519;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  font-weight: 300;
  color: #595961;
`;

const LastUpdated = styled.p`
  font-size: 13px;
  color: #62626b;
  text-align: center;
  margin-bottom: 14px;
`;

const RefreshBtn = styled.button`
  display: block;
  margin: 0 auto 20px;
  padding: 8px 20px;
  border-radius: 999px;
  border: 1px solid #d5d5dc;
  background: #ffffff;
  color: #202024;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f4f1fc;
    border-color: #7965bc;
    color: #45358b;
  }

  &:focus-visible {
    outline: 2px solid #6850aa;
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
  gap: 12px;
`;

const Card = styled.div`
  background: #f7f7f9;
  border: 1px solid #dedee3;
  border-radius: 14px;
  padding: 14px;
  animation: ${fadeIn} 0.3s ease;
  transition: border-color 0.2s;
  cursor: pointer;

  &:hover {
    border-color: #7965bc;
  }
`;

const CardHeader = styled.div`
  display: flex;
  gap: 12px;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const SymbolLabel = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #151519;
`;

const CompanyName = styled.div`
  font-size: 13px;
  font-weight: 300;
  color: #595961;
  margin-top: 2px;
`;

const Price = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #151519;
  text-align: right;
`;

const Change = styled.div<{ $positive: boolean }>`
  font-size: 14px;
  font-weight: 500;
  text-align: right;
  color: ${(p) => (p.$positive ? '#187143' : '#b13a49')};
`;

const StatsRow = styled.div`
  display: flex;
  gap: 8px;
  justify-content: space-between;
  margin-top: 9px;
  padding-top: 8px;
  border-top: 1px solid #dedee3;
`;

const Stat = styled.div`
  text-align: center;
`;

const StatLabel = styled.div`
  font-size: 11px;
  font-weight: 400;
  color: #62626b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
`;

const StatValue = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #35313e;
`;

const SkeletonCard = styled.div`
  background: #f7f7f9;
  border: 1px solid #dedee3;
  border-radius: 14px;
  padding: 14px;
  height: 126px;
  overflow: hidden;

  &::after {
    content: '';
    display: block;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(104, 80, 170, 0.08) 50%,
      transparent 100%
    );
    background-size: 400px 100%;
    animation: ${shimmer} 1.5s infinite;
  }
`;

const NoKeyMsg = styled.div`
  text-align: center;
  padding: 36px 20px;
  color: #595961;
  font-size: 16px;
  line-height: 1.7;

  a {
    color: #45358b;
    text-decoration: underline;
  }
`;

const ExchangeRateCard = styled.div`
  background: #f7f7f9;
  border: 1px solid #dedee3;
  border-radius: 14px;
  padding: 14px 24px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;

  @media (max-width: 640px) {
    flex-wrap: wrap;
  }
`;

const ExchangeLabel = styled.span`
  font-size: 15px;
  font-weight: 400;
  color: #595961;
`;

const ExchangeValue = styled.span`
  font-size: 28px;
  font-weight: 700;
  color: #151519;
`;

const ExchangeChange = styled.span<{ $positive: boolean }>`
  font-size: 15px;
  font-weight: 500;
  color: ${(p) => (p.$positive ? '#187143' : '#b13a49')};
`;

/* ── Modal Styled Components ── */
const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  background: rgba(21, 21, 25, 0.25);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${fadeIn} 0.2s ease;
`;

const Modal = styled.div`
  width: 90vw;
  max-width: 1000px;
  height: 70vh;
  background: #ffffff;
  border: 1px solid #dedee3;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid #dedee3;
`;

const ModalTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #151519;
  margin: 0;
`;

const ModalCloseBtn = styled.button`
  background: none;
  border: none;
  color: #595961;
  font-size: 20px;
  cursor: pointer;
  padding: 0;

  &:hover {
    color: #45358b;
  }

  &:focus-visible {
    outline: 2px solid #6850aa;
    outline-offset: 3px;
  }
`;

const ChartContainer = styled.div`
  flex: 1;
`;

/* ── TradingView Chart ── */
const TradingViewChart: React.FC<{ symbol: string }> = ({ symbol }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [[symbol]],
      chartOnly: false,
      width: '100%',
      height: '100%',
      locale: 'en',
      colorTheme: 'light',
      autosize: true,
      showVolume: true,
      showMA: false,
      hideDateRanges: false,
      hideMarketStatus: false,
      hideSymbolLogo: false,
      scalePosition: 'right',
      scaleMode: 'Normal',
      fontFamily: 'Inter, sans-serif',
      fontSize: '10',
      noTimeScale: false,
      valuesTracking: '1',
      changeMode: 'price-and-percent',
      chartType: 'area',
      lineWidth: 2,
      lineType: 0,
      dateRanges: ['1d|1', '1w|15', '1m|30', '3m|60', '12m|1D', '60m|1W', 'all|1M'],
    });

    containerRef.current.appendChild(script);
  }, [symbol]);

  return (
    <ChartContainer>
      <div
        className="tradingview-widget-container"
        ref={containerRef}
        style={{ height: '100%', width: '100%' }}
      />
    </ChartContainer>
  );
};

/* ── Component ── */
export const StocksPage: React.FC = () => {
  const [quotes, setQuotes] = useState<StockQuote[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [fxRate, setFxRate] = useState<{
    rate: number;
    change: number;
    changePercent: number;
  } | null>(null);
  const hasKey = !!process.env.FINNHUB_API_KEY;

  const loadQuotes = async () => {
    setLoading(true);
    const data = await fetchAllQuotes(watchlist);
    setQuotes(data);
    setLastUpdated(new Date().toLocaleTimeString());
    setLoading(false);
  };

  const loadFxRate = async () => {
    const apiKey = process.env.FINNHUB_API_KEY;
    if (!apiKey) return;
    try {
      const res = await fetch(`https://finnhub.io/api/v1/forex/rates?base=USD&token=${apiKey}`);
      if (!res.ok) return;
      const data = await res.json();
      const cadRate = data?.quote?.CAD;
      if (cadRate) {
        setFxRate({ rate: cadRate, change: 0, changePercent: 0 });
      }
    } catch (e) {
      console.error('FX rate error:', e);
    }
  };

  useEffect(() => {
    if (hasKey) {
      loadQuotes();
      loadFxRate();
    } else {
      setLoading(false);
    }
  }, []);

  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) setSelectedSymbol(null);
  }, []);

  return (
    <>
      <PageWrapper data-light-page data-stockspage>
        <AmbientSphere />
        <Container>
          <TitleBar>
            <Title>Stock Watchlist</Title>
            <Subtitle>My favourite stocks — live prices from Finnhub</Subtitle>
          </TitleBar>

          {!hasKey ? (
            <NoKeyMsg>
              Add your free{' '}
              <a href="https://finnhub.io/" target="_blank" rel="noreferrer">
                Finnhub
              </a>{' '}
              API key to <code>.env</code> as <code>FINNHUB_API_KEY</code> to see live prices.
            </NoKeyMsg>
          ) : (
            <>
              {fxRate && (
                <ExchangeRateCard>
                  <ExchangeLabel>USD → CAD</ExchangeLabel>
                  <ExchangeValue>{fxRate.rate.toFixed(4)}</ExchangeValue>
                  <ExchangeChange $positive={fxRate.change >= 0}>
                    {fxRate.change >= 0 ? '+' : ''}
                    {fxRate.change.toFixed(4)} ({fxRate.changePercent.toFixed(2)}%)
                  </ExchangeChange>
                </ExchangeRateCard>
              )}
              {lastUpdated && <LastUpdated>Last updated: {lastUpdated}</LastUpdated>}
              <RefreshBtn data-refresh-prices onClick={loadQuotes} disabled={loading}>
                {loading ? 'Loading...' : '↻ Refresh prices'}
              </RefreshBtn>
              <Grid>
                {loading
                  ? watchlist.map((s) => <SkeletonCard key={s.symbol} />)
                  : quotes.map((q) => (
                      <Card
                        data-stock-card
                        key={q.symbol}
                        onClick={() => setSelectedSymbol(q.symbol)}
                      >
                        <CardHeader>
                          <div>
                            <SymbolLabel>{q.symbol}</SymbolLabel>
                            <CompanyName>{q.name}</CompanyName>
                          </div>
                          <div>
                            <Price>${q.currentPrice.toFixed(2)}</Price>
                            <Change $positive={q.change >= 0}>
                              {q.change >= 0 ? '+' : ''}
                              {q.change.toFixed(2)} ({q.changePercent.toFixed(2)}%)
                            </Change>
                          </div>
                        </CardHeader>
                        <StatsRow>
                          <Stat>
                            <StatLabel>Open</StatLabel>
                            <StatValue>${q.openPrice.toFixed(2)}</StatValue>
                          </Stat>
                          <Stat>
                            <StatLabel>High</StatLabel>
                            <StatValue>${q.highPrice.toFixed(2)}</StatValue>
                          </Stat>
                          <Stat>
                            <StatLabel>Low</StatLabel>
                            <StatValue>${q.lowPrice.toFixed(2)}</StatValue>
                          </Stat>
                          <Stat>
                            <StatLabel>Prev Close</StatLabel>
                            <StatValue>${q.prevClose.toFixed(2)}</StatValue>
                          </Stat>
                        </StatsRow>
                      </Card>
                    ))}
              </Grid>
            </>
          )}
        </Container>
      </PageWrapper>

      {selectedSymbol && (
        <Overlay onClick={handleOverlayClick}>
          <Modal data-stock-modal>
            <ModalHeader>
              <ModalTitle>{selectedSymbol} — Chart</ModalTitle>
              <ModalCloseBtn onClick={() => setSelectedSymbol(null)}>✕</ModalCloseBtn>
            </ModalHeader>
            <TradingViewChart symbol={selectedSymbol} />
          </Modal>
        </Overlay>
      )}
    </>
  );
};
