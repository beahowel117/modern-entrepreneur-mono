"use client";

import { useEffect, useState, useRef } from "react";

function ScoreBar({value, color}: {value: number, color: string}) {
  return (
    <div style={{ width: "100%", height: 4, backgroundColor: "#1a1a2e", borderRadius: 2, overflow: "hidden" }} >
      <div
        style={{ width: `${value}%`, height: "100%", backgroundColor: color, borderRadius: 2, transition: "width 1s ease" }}
      />
    </div>
  );
};

function VerdictBadge({verdict}: {verdict: string}) {
  const colors: Record<string, { bg: string; border: string; text: string }> = {
    "GREAT IDEA": { bg: "#0d2b1a", border: "#00ff87", text: "#00ff87" },
    "GOOD IDEA": { bg: "#0d2020", border: "#00e5cc", text: "#00e5cc" },
    "NEUTRAL": { bg: "#1a1a0d", border: "#c8b400", text: "#c8b400" },
    "AVOID": { bg: "#2b0d0d", border: "#ff4444", text: "#ff4444" },
  };

  const c = colors[verdict] || colors["NEUTRAL"];
  return (
    <span style={{ 
      fontSize: 12,
      fontFamily: "'Space Mono', monospace",
      fontWeight: 700,
      letterSpacing: "0.12em",
      padding: "3px 8px",
      borderRadius: 2,
      border: `1px solid ${c.border}`,
      background: c.bg,
      color: c.text, 
      }}>
      {verdict}
    </span>
  );
};

function UnitCard({ unit, index }: { unit: any, index: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), index * 120);
    return () => clearTimeout(t);
  }, [index]);

  const demandColor = unit.demand_score >= 70 ? "#00ff87" : unit.demand_score >= 45 ? "#c8b400" : "#ff4444";

  return (
    <div style={{ 
      opacity: visible ? 1 : 0, 
      transform: visible ? "translateY(0)" : "translateY(20px)", 
      transition: "opacity 0.5s ease, transform 0.5s ease",
      background: "#0a0a18",
      // backgroundColor: "#1a1a2e",
      border: "1px solid #1e1e3a",
      borderRadius: 8,
      padding: "20px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 12,
     }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>{unit.icon}</span>
          <div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: "#e0e0ff", fontWeight: 700 }}>
              {unit.type}
            </div>
            <div style={{ fontSize: 11, color: "#5a5a8a", marginTop: 2 }}>
              {unit.insight}
            </div>
          </div>
        </div>
        <VerdictBadge verdict={unit.verdict} />
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "#5a5a8a", letterSpacing: "0.1em" }}>
            DEMAND SCORE
          </span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: demandColor, fontWeight: 700 }}>
            {unit.demand_score}/100
          </span>
        </div>
        <ScoreBar value={unit.demand_score} color={demandColor} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[
          { label: "THIS WEEKEND", data: unit.this_year },
          { label: "NEXT YEAR", data: unit.next_year },
        ].map(({ label, data }) => (
          <div key={label} style={{
            background: "#060612",
            border: "1px solid #131326",
            borderRadius: 6,
            padding: "12px 14px",
          }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: "#3a3a6a", letterSpacing: "0.12em", marginBottom: 10 }}>
              {label}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {[
                { label: "Listed", value: data.total_listed, color: "#8888bb" },
                { label: "Booked", value: data.booked_count, color: "#ff6b6b" },
                { label: "Available", value: data.available_count, color: "#00e5cc" },
                { label: "Occupancy", value: `${data.occupancy_rate}%`, color: data.occupancy_rate >= 70 ? "#00ff87" : data.occupancy_rate >= 45 ? "#c8b400" : "#ff4444" },
              ].map(row => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 10, color: "#3a3a6a" }}>{row.label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, color: row.color }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    
    </div>
  )
};

function LoadingDots() {
  const [dots, setDots] = useState("");
  useEffect(() => {
    const t = setInterval(() => setDots(d => d.length >= 3 ? "" : d + "."), 400);
    return () => clearInterval(t);
  }, []);
  return <span>{dots}</span>;
}

function TerminalLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s", fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#3a3a6a", lineHeight: 1.8 }}>
      <span style={{ color: "#2a2a5a" }}>›</span> {text}
    </div>
  );
}

export default function Home() {
  const [location, setLocation] = useState("");
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const analyze = async () => {
    if (!location.trim() || !idea.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    setPhase("Initializing market scan");

    const phases = [
      "Identifying unit types",
      "Scanning rental platforms",
      "Simulating consumer searches",
      "Analyzing this weekend's availability",
      "Projecting next year's supply",
      "Computing demand scores",
      "Generating market report",
    ];

    let phaseIndex = 0;
    const phaseTimer = setInterval(() => {
      if (phaseIndex < phases.length) {
        setPhase(phases[phaseIndex++]);
      }
    }, 2200);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location, idea }),
      });

      clearInterval(phaseTimer);

      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();
      setResult(data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e: any) {
      clearInterval(phaseTimer);
      setError(e.message);
    } finally {
      setLoading(false);
      setPhase("");
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) analyze();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#04040f",
      color: "#e0e0ff",
      fontFamily: "'DM Sans', sans-serif",
      padding: "0 0 80px",
    }}>
      <div style={{ position: "relative", zIndex: 1, maxWidth: 760, margin: "0 auto", padding: "0 24px" }}>

        <div style={{ paddingTop: 56, paddingBottom: 48, borderBottom: "1px solid #0e0e22" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 8, height: 8, borderRadius: "50%", background: "#00ff87",
              boxShadow: "0 0 8px #00ff87",
            }} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "#3a3a6a", letterSpacing: "0.2em" }}>
              MARKET INTELLIGENCE
            </span>
          </div>
          <h1 style={{
            fontSize: "clamp(28px, 5vw, 42px)",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: 0,
            color: "#e0e0ff",
          }}>
            Is your business idea<br />
            <span style={{ color: "#00ff87", fontWeight: 600 }}>worth the investment?</span>
          </h1>
          <p style={{ marginTop: 16, fontSize: 14, color: "#5a5a8a", lineHeight: 1.6, maxWidth: 480 }}>
            Enter your location and idea. The AI will scan rental marketplaces, simulate real consumer searches, and surface supply/demand data across unit types.
          </p>
        </div>

        <div style={{ paddingTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { label: "YOUR LOCATION", value: location, setter: setLocation, placeholder: "e.g. New York City, NY" },
            { label: "BUSINESS IDEA", value: idea, setter: setIdea, placeholder: "e.g. Buy an RV to rent out on RVShare and Outdoorsy" },
          ].map(({ label, value, setter, placeholder }) => (
            <div key={label}>
              <label style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: "#3a3a6a", letterSpacing: "0.2em", display: "block", marginBottom: 8 }}>
                {label}
              </label>
              <input
                value={value}
                onChange={e => setter(e.target.value)}
                onKeyDown={handleKey}
                placeholder={placeholder}
                disabled={loading}
                style={{
                  width: "100%",
                  background: "#07071a",
                  border: "1px solid #1e1e3a",
                  borderRadius: 6,
                  padding: "14px 16px",
                  fontSize: 14,
                  color: "#e0e0ff",
                  outline: "none",
                  fontFamily: "'DM Sans', sans-serif",
                  boxSizing: "border-box",
                  caretColor: "#00ff87",
                }}
              />
            </div>
          ))}

          <button
            onClick={analyze}
            disabled={loading || !location.trim() || !idea.trim()}
            style={{
              marginTop: 8,
              padding: "14px 28px",
              background: loading ? "#07071a" : "#00ff87",
              color: loading ? "#3a3a6a" : "#04040f",
              border: loading ? "1px solid #1e1e3a" : "none",
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "'Space Mono', monospace",
              letterSpacing: "0.08em",
              cursor: loading ? "not-allowed" : "pointer",
              alignSelf: "flex-start",
            }}
          >
            {loading ? <>ANALYZING<LoadingDots /></> : "ANALYZE MARKET →"}
          </button>

          {loading && (
            <div style={{
              marginTop: 8,
              background: "#06061a",
              border: "1px solid #0e0e22",
              borderRadius: 6,
              padding: "16px 20px",
            }}>
              <TerminalLine text="Connecting to market data sources" delay={0} />
              <TerminalLine text="Querying platforms and peer marketplaces" delay={600} />
              <TerminalLine text="Simulating consumer booking flow" delay={1200} />
              <TerminalLine text={phase} delay={1800} />
            </div>
          )}

          {error && (
            <div style={{
              background: "#1a0606",
              border: "1px solid #3a1010",
              borderRadius: 6,
              padding: "12px 16px",
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              color: "#ff6b6b",
            }}>
              Error: {error}
            </div>
          )}
        </div>

        {result && (
          <div ref={resultRef} style={{ marginTop: 56 }}>
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 32,
              paddingBottom: 24,
              borderBottom: "1px solid #0e0e22",
            }}>
              {[
                { label: "MARKET", value: result.location },
                { label: "THIS WEEKEND", value: result.this_weekend },
                { label: "NEXT YEAR", value: result.next_year_weekend },
                { label: "SOURCES", value: result.platforms?.join(", ") },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  background: "#07071a",
                  border: "1px solid #0e0e22",
                  borderRadius: 4,
                  padding: "6px 12px",
                }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 8, color: "#3a3a6a", letterSpacing: "0.15em", marginBottom: 2 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 11, color: "#8888bb" }}>{value}</div>
                </div>
              ))}
            </div>

            <div style={{
              background: "#070714",
              border: "1px solid #1a1a3a",
              borderLeft: "3px solid #00ff87",
              borderRadius: "0 6px 6px 0",
              padding: "16px 20px",
              marginBottom: 32,
              fontSize: 13,
              color: "#a0a0cc",
              lineHeight: 1.7,
            }}>
              {result.summary}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {result.units?.sort((a: any, b: any) => b.demand_score - a.demand_score).map((unit: any, i: number) => (
                <UnitCard key={unit.type} unit={unit} index={i} />
              ))}
            </div>

            <div style={{
              marginTop: 32,
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              color: "#2a2a4a",
              letterSpacing: "0.1em",
              lineHeight: 1.8,
            }}>
              * Estimates based on AI market analysis. Validate with direct platform research before investing.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

