import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, RefreshCw, BarChart2, TrendingUp, DollarSign, ShieldAlert, Award, Zap } from "lucide-react";

interface DataPoint {
  tick: number;
  price: number;
  ma: number;
  pnl: number;
  signal?: "BUY" | "SELL";
}

const STRATEGIES = {
  spread: {
    name: "Market Maker (Spread Capture)",
    asset: "SEASHELLS",
    description: "Quotes bid-ask liquidity to capture small structural imbalances. High win rate, steady slow gains.",
    pnlMultiplier: 1.15,
    signals: [12, 28, 45, 62, 80, 95],
    prices: [10002, 10005, 10001, 10008, 10003, 10009, 10004, 10012, 10006, 10015],
  },
  reversion: {
    name: "Mean Reversion (Bollinger Arbitrage)",
    asset: "AMETHYSTS",
    description: "Detects standard deviation breakouts from the 20-period moving average. High variance, larger trade size.",
    pnlMultiplier: 1.85,
    signals: [18, 35, 54, 75, 90],
    prices: [9985, 9970, 9965, 9992, 10015, 10025, 10005, 9990, 10010, 9980],
  },
  arbitrage: {
    name: "Cross-Asset Futures Spread",
    asset: "STARFISH / ORCA",
    description: "Exploits cointegrated price spreads between the raw asset and synthetic futures index.",
    pnlMultiplier: 2.40,
    signals: [10, 25, 40, 58, 70, 85, 98],
    prices: [1.02, 1.05, 0.98, 1.07, 1.01, 1.09, 1.03, 1.11, 1.05, 1.14],
  }
};

export function QuantitativeArena() {
  const [activeStrategyKey, setActiveStrategyKey] = useState<keyof typeof STRATEGIES>("spread");
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<"normal" | "turbo">("normal");
  const [tick, setTick] = useState(0);
  const [chartData, setChartData] = useState<DataPoint[]>([]);
  const [tradeLogs, setTradeLogs] = useState<{ id: number; tick: number; type: "BUY" | "SELL"; price: number; pnl: number }[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const strategy = STRATEGIES[activeStrategyKey];

  // Generate continuous simulation points
  const generateNextPoint = (t: number, prevPoint?: DataPoint): DataPoint => {
    let price = 10000;
    let ma = 10000;
    let pnl = 0;

    if (prevPoint) {
      price = prevPoint.price;
      pnl = prevPoint.pnl;
    }

    // Dynamic price walk based on active strategy
    const rand = Math.sin(t * 0.25) * 8 + Math.cos(t * 0.1) * 12 + (Math.random() - 0.5) * 6;
    if (activeStrategyKey === "spread") {
      price = 10000 + rand * 0.6;
    } else if (activeStrategyKey === "reversion") {
      price = 10000 + Math.sin(t * 0.15) * 45 + (Math.random() - 0.5) * 15;
    } else {
      price = 1.0 + Math.sin(t * 0.18) * 0.08 + (Math.random() - 0.5) * 0.02;
    }

    // Compute simple moving average (simulation)
    ma = prevPoint ? prevPoint.ma * 0.85 + price * 0.15 : price;

    // Trading signals logic
    let signal: "BUY" | "SELL" | undefined;
    const isSignalTick = strategy.signals.some((sTick) => (t % 100) === sTick);

    if (isSignalTick) {
      if (activeStrategyKey === "spread") {
        signal = price > ma ? "SELL" : "BUY";
        pnl += signal === "BUY" ? 1.5 * strategy.pnlMultiplier : 2.0 * strategy.pnlMultiplier;
      } else if (activeStrategyKey === "reversion") {
        signal = price > ma + 15 ? "SELL" : price < ma - 15 ? "BUY" : undefined;
        if (signal) {
          pnl += signal === "BUY" ? 12.0 * strategy.pnlMultiplier : 15.0 * strategy.pnlMultiplier;
        }
      } else {
        signal = price > ma + 0.02 ? "SELL" : "BUY";
        pnl += 25.0 * strategy.pnlMultiplier;
      }
    } else if (prevPoint) {
      // Small market decay or accrual
      pnl += (Math.random() - 0.48) * 0.8;
    }

    return {
      tick: t,
      price,
      ma,
      pnl: Math.max(0, pnl),
      signal,
    };
  };

  // Reset Backtest
  const resetSimulation = () => {
    setIsPlaying(false);
    setTick(0);
    setChartData([]);
    setTradeLogs([]);
  };

  // Trigger effect when play state changes or tick advances
  useEffect(() => {
    if (isPlaying) {
      const delay = speed === "turbo" ? 50 : 250;
      intervalRef.current = setInterval(() => {
        setTick((prev) => {
          const nextTick = prev + 1;
          setChartData((prevData) => {
            const lastPoint = prevData[prevData.length - 1];
            const nextPoint = generateNextPoint(nextTick, lastPoint);

            // Log trades if signal is triggered
            if (nextPoint.signal) {
              setTradeLogs((prevLogs) => [
                {
                  id: Date.now() + nextTick,
                  tick: nextTick,
                  type: nextPoint.signal!,
                  price: parseFloat(nextPoint.price.toFixed(activeStrategyKey === "arbitrage" ? 4 : 1)),
                  pnl: parseFloat(nextPoint.pnl.toFixed(1)),
                },
                ...prevLogs.slice(0, 15),
              ]);
            }

            // Keep buffer size constant (last 60 ticks)
            const buffer = [...prevData, nextPoint];
            return buffer.slice(-60);
          });
          return nextTick;
        });
      }, delay);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, activeStrategyKey, speed]);

  // Handle strategy change
  const handleStrategyChange = (key: keyof typeof STRATEGIES) => {
    setActiveStrategyKey(key);
    resetSimulation();
  };

  // Compile SVG dimensions & values for paths
  const svgWidth = 550;
  const svgHeight = 220;
  const padding = 20;

  // Compute scale boundaries
  const prices = chartData.map((d) => d.price);
  const minPrice = prices.length ? Math.min(...prices) * 0.999 : 9950;
  const maxPrice = prices.length ? Math.max(...prices) * 1.001 : 10050;
  const priceRange = maxPrice - minPrice || 1;

  const pnls = chartData.map((d) => d.pnl);
  const maxPnl = pnls.length ? Math.max(...pnls, 100) : 100;

  const getSvgCoordinates = (index: number, val: number, isPnl = false) => {
    const totalPoints = chartData.length;
    const x = padding + (index / Math.max(1, totalPoints - 1)) * (svgWidth - padding * 2);
    
    if (isPnl) {
      const y = svgHeight - padding - (val / maxPnl) * (svgHeight - padding * 2);
      return { x, y };
    } else {
      const y = svgHeight - padding - ((val - minPrice) / priceRange) * (svgHeight - padding * 2);
      return { x, y };
    }
  };

  // Generate SVG Path coordinates
  const pricePath = chartData
    .map((d, idx) => {
      const { x, y } = getSvgCoordinates(idx, d.price);
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const maPath = chartData
    .map((d, idx) => {
      const { x, y } = getSvgCoordinates(idx, d.ma);
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const pnlPath = chartData
    .map((d, idx) => {
      const { x, y } = getSvgCoordinates(idx, d.pnl, true);
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const lastPoint = chartData[chartData.length - 1] || { price: 0, ma: 0, pnl: 0 };

  return (
    <div id="quant-arena-section" className="bg-[#0E0E0E] border border-ink rounded-none overflow-hidden shadow-2xl max-w-5xl mx-auto flex flex-col lg:flex-row h-auto lg:h-[580px]">
      {/* Left Column: Interactive Sim Visualizer */}
      <div className="flex-1 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-ink">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <h3 className="serif font-extrabold text-slate-100 text-base tracking-wide uppercase">Algorithmic Backtester</h3>
            </div>
            <div className="flex items-center gap-1.5 bg-accent/10 text-accent font-mono text-[8px] px-2.5 py-1 rounded-none border border-accent/20 tracking-widest font-black uppercase">
              <Award className="w-3.5 h-3.5" />
              IMC PROSPERITY TOP 13%
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-black/40 p-3.5 rounded-none border border-ink">
              <div className="font-mono text-[8px] text-slate-500 uppercase tracking-widest font-bold">Current Asset</div>
              <div className="font-sans font-bold text-slate-200 text-sm mt-0.5">{strategy.asset}</div>
            </div>
            <div className="bg-black/40 p-3.5 rounded-none border border-ink">
              <div className="font-mono text-[8px] text-slate-500 uppercase tracking-widest font-bold">Backtest Run-time</div>
              <div className="font-sans font-bold text-accent text-sm mt-0.5">{tick} ticks</div>
            </div>
            <div className="bg-black/40 p-3.5 rounded-none border border-accent/20 shadow-[0_2px_12px_rgba(234,179,8,0.02)]">
              <div className="font-mono text-[8px] text-slate-500 uppercase tracking-widest font-bold">Accumulated PnL</div>
              <div className="font-mono font-bold text-accent text-sm flex items-center mt-0.5">
                <DollarSign className="w-3.5 h-3.5" />
                {lastPoint.pnl.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </div>
            </div>
          </div>

          {/* SVG Custom Rendered Real-time Chart */}
          <div className="bg-black/40 border border-ink rounded-none p-4 relative h-[250px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            
            {chartData.length < 2 ? (
              <div className="flex flex-col items-center justify-center text-slate-500 gap-3">
                <BarChart2 className="w-10 h-10 text-neutral-800 animate-pulse" />
                <p className="font-mono text-xs text-center text-slate-500">Click &quot;Play&quot; to begin active strategy simulation</p>
              </div>
            ) : (
              <svg className="w-full h-full" viewBox={`0 0 ${svgWidth} ${svgHeight}`} preserveAspectRatio="none">
                {/* Grid guidelines */}
                <line x1={padding} y1={padding} x2={svgWidth - padding} y2={padding} stroke="rgba(245, 245, 240, 0.08)" strokeDasharray="3 3" />
                <line x1={padding} y1={svgHeight / 2} x2={svgWidth - padding} y2={svgHeight / 2} stroke="rgba(245, 245, 240, 0.08)" strokeDasharray="3 3" />
                <line x1={padding} y1={svgHeight - padding} x2={svgWidth - padding} y2={svgHeight - padding} stroke="rgba(245, 245, 240, 0.08)" strokeDasharray="3 3" />

                {/* Moving Average Path */}
                <path d={maPath} fill="none" stroke="#EAB308" strokeWidth="1.5" strokeOpacity="0.45" />

                {/* Asset Price Path */}
                <path d={pricePath} fill="none" stroke="#F5F5F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                {/* PnL Path */}
                <path d={pnlPath} fill="none" stroke="#EAB308" strokeWidth="2" strokeDasharray="4 2" strokeOpacity="0.85" />

                {/* Signal Markers */}
                {chartData.map((d, idx) => {
                  if (!d.signal) return null;
                  const { x, y } = getSvgCoordinates(idx, d.price);
                  const isBuy = d.signal === "BUY";
                  return (
                    <g key={idx}>
                      <polygon
                        points={isBuy ? `${x},${y - 8} ${x - 5},${y + 2} ${x + 5},${y + 2}` : `${x},${y + 8} ${x - 5},${y - 2} ${x + 5},${y - 2}`}
                        fill={isBuy ? "#EAB308" : "#ef4444"}
                      />
                      <circle cx={x} cy={y} r="2" fill="#fff" />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Float Legend */}
            {chartData.length >= 2 && (
              <div className="absolute top-2 right-3 flex items-center gap-3.5 font-mono text-[8px] bg-black/90 px-2.5 py-1.5 rounded-none border border-ink">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-0.5 bg-[#F5F5F0] inline-block" />
                  <span className="text-slate-400">PRICE ({lastPoint.price.toFixed(activeStrategyKey === "arbitrage" ? 4 : 1)})</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-0.5 bg-[#EAB308] inline-block opacity-60" />
                  <span className="text-slate-400">MA ({lastPoint.ma.toFixed(activeStrategyKey === "arbitrage" ? 4 : 1)})</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-0.5 bg-[#EAB308] inline-block border-dashed border-t" />
                  <span className="text-slate-400">PNL (${lastPoint.pnl.toFixed(1)})</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Console Playback Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
          <div className="flex items-center gap-2">
            <button
              id="quant-play-btn"
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-3.5 rounded-none transition-all duration-200 cursor-pointer ${
                isPlaying ? "bg-accent/10 border border-accent/20 text-accent" : "bg-accent hover:bg-yellow-500 text-black"
              }`}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <button
              id="quant-reset-btn"
              onClick={resetSimulation}
              className="p-3.5 rounded-none bg-black border border-ink text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
            </button>

            <div className="h-6 w-[1px] bg-ink mx-2" />

            <div className="flex rounded-none bg-black p-1 border border-ink">
              <button
                id="quant-speed-normal"
                onClick={() => setSpeed("normal")}
                className={`px-3 py-1 text-[9px] rounded-none font-mono font-bold transition-all cursor-pointer ${
                  speed === "normal" ? "bg-accent/15 text-accent border border-accent/25" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                1x
              </button>
              <button
                id="quant-speed-turbo"
                onClick={() => setSpeed("turbo")}
                className={`px-3 py-1 text-[9px] rounded-none font-mono font-bold transition-all flex items-center gap-0.5 cursor-pointer ${
                  speed === "turbo" ? "bg-accent/15 text-accent border border-accent/25" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Zap className="w-3 h-3 fill-current" />
                TURBO
              </button>
            </div>
          </div>

          <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">
            {isPlaying ? "🔥 LIVE SIMULATING BACKTEST" : "⏸ SIMULATOR PAUSED"}
          </span>
        </div>
      </div>

      {/* Right Column: Strategy Selection and Trade Logs */}
      <div className="w-full lg:w-96 bg-black/90 p-6 flex flex-col justify-between border-l border-ink">
        <div>
          <span className="font-mono text-[8px] text-accent block uppercase tracking-widest font-black mb-3">SELECT TRADING ENGINE</span>
          <div className="space-y-3 mb-6">
            {(Object.keys(STRATEGIES) as Array<keyof typeof STRATEGIES>).map((key) => {
              const strat = STRATEGIES[key];
              return (
                <button
                  key={key}
                  id={`strat-btn-${key}`}
                  onClick={() => handleStrategyChange(key)}
                  className={`w-full text-left p-3.5 rounded-none border transition-all cursor-pointer ${
                    activeStrategyKey === key
                      ? "bg-accent/10 border-accent/30 text-accent"
                      : "border-ink bg-black/45 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-sans font-extrabold text-xs">{strat.name}</span>
                    <span className="font-mono text-[9px] bg-black px-1.5 py-0.5 rounded-none border border-ink text-slate-400">
                      x{strat.pnlMultiplier.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-[10px] leading-relaxed text-slate-500 font-sans">
                    {strat.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="border-t border-ink pt-4">
            <span className="font-mono text-[8px] text-accent block uppercase tracking-widest font-black mb-2.5">STRATEGY SIGNALS LOGGER</span>
            <div className="space-y-1.5 h-[180px] overflow-y-auto pr-1 text-[10px] font-mono scrollbar-thin">
              {tradeLogs.length === 0 ? (
                <div className="h-full flex items-center justify-center text-slate-600">
                  <span>No signal transactions recorded.</span>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {tradeLogs.map((log) => (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-between p-2 rounded-none bg-black border border-ink hover:bg-neutral-900 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.2 rounded-none font-bold text-[8px] ${
                          log.type === "BUY" ? "bg-accent/15 text-accent border border-accent/25" : "bg-red-500/10 text-red-400"
                        }`}>
                          {log.type}
                        </span>
                        <span className="text-slate-400">Tick {log.tick}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-slate-500">Price: <span className="text-slate-300">${log.price}</span></span>
                        <span className="text-accent font-bold">+{log.pnl}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-ink text-[9px] text-slate-600 font-mono leading-relaxed flex items-start gap-2 bg-black/90">
          <ShieldAlert className="w-3.5 h-3.5 text-accent/60 shrink-0 mt-0.5" />
          <span>Note: Fully decentralized simulations executing quantitative modeling based on standard deviations and moving averages.</span>
        </div>
      </div>
    </div>
  );
}
