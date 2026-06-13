// Live data pipeline visualization (Databricks Medallion Simulation)
const { useState, useEffect, useRef } = React;

const NODES = [
  // Column 1: Sources
  { id: 'kafka',      x: 40,  y: 50,  label: 'Kafka Stream', sub: 'event ingestion',         color: 'var(--green)' },
  { id: 'api',        x: 40,  y: 150, label: 'REST API',     sub: 'json webhook stream',     color: 'var(--green)' },
  { id: 'rds',        x: 40,  y: 250, label: 'PostgreSQL',   sub: 'CDC (Debezium)',          color: 'var(--green)' },
  { id: 'synapse',    x: 40,  y: 350, label: 'Azure Synapse',sub: 'enterprise warehouse',    color: 'var(--green)' },
  // Column 2: Raw Layer
  { id: 'raw',        x: 200, y: 185, label: 'RAW Landing',  sub: 'raw landing zone files',  color: 'var(--cyan)' },
  // Column 3, 4, 5: Medallion Lakehouse
  { id: 'bronze',     x: 350, y: 185, label: 'Bronze Delta', sub: 'raw delta storage',       color: 'var(--lime)' },
  { id: 'silver',     x: 500, y: 185, label: 'Silver Delta', sub: 'cleaned & enriched',      color: 'var(--lime)' },
  { id: 'gold',       x: 650, y: 185, label: 'Gold Delta',   sub: 'business aggregates',     color: 'var(--lime)' },
  // Column 6: Serve
  { id: 'ml',         x: 810, y: 80,  label: 'ML / Modelos IA',sub: 'training & inference',    color: 'var(--amber)' },
  { id: 'api_serve',  x: 810, y: 200, label: 'REST API Serve',sub: 'real-time model serving', color: 'var(--amber)' },
  { id: 'bi',         x: 810, y: 320, label: 'Power BI',sub: 'reporting dashboards',    color: 'var(--amber)' },
];

const EDGES = [
  ['kafka', 'raw'],
  ['api', 'raw'],
  ['rds', 'raw'],
  ['synapse', 'raw'],
  ['raw', 'bronze'],
  ['bronze', 'silver'],
  ['silver', 'gold'],
  ['silver', 'ml'],
  ['gold', 'ml'],
  ['gold', 'bi'],
  ['ml', 'gold'],
  ['ml', 'api_serve'],
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Pipeline() {
  const reduced = prefersReducedMotion();
  const [active, setActive] = useState(new Set());
  const [stats, setStats] = useState({
    events: 0,
    integrity: 99.985,
    latency: 15,
    rate: 22400,
    cpu: 45,
    errors: 0
  });
  const tickRef = useRef(0);

  useEffect(() => {
    if (reduced) return; // respect prefers-reduced-motion
    const interval = setInterval(() => {
      tickRef.current += 1;
      // Random active edges
      const next = new Set();
      const count = 3 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        const e = EDGES[Math.floor(Math.random() * EDGES.length)];
        next.add(`${e[0]}-${e[1]}`);
        next.add(e[0]);
        next.add(e[1]);
      }
      setActive(next);
      // Stats
      setStats((s) => ({
        events: s.events + Math.floor(8000 + Math.random() * 6000),
        integrity: Math.min(100, 99.98 + Math.random() * 0.02),
        latency: Math.floor(8 + Math.random() * 8),
        rate: Math.floor(19000 + Math.random() * 7000),
        cpu: Math.floor(40 + Math.random() * 25),
        errors: Math.random() > 0.85 ? Math.floor(Math.random() * 2) : 0,
      }));
    }, 900);
    return () => clearInterval(interval);
  }, [reduced]);

  const edgePath = (a, b) => {
    const na = NODES.find((n) => n.id === a);
    const nb = NODES.find((n) => n.id === b);

    // Vertical line for same column nodes
    if (na.x === nb.x) {
      const x = na.x + 65; // half of 130
      if (na.y < nb.y) {
        return `M ${x} ${na.y + 60} L ${x} ${nb.y}`;
      } else {
        return `M ${x} ${na.y} L ${x} ${nb.y + 60}`;
      }
    }

    // Backward loop (e.g. ML -> Gold)
    if (na.x > nb.x) {
      const x1 = na.x;
      const y1 = na.y + 30;
      const x2 = nb.x + 130;
      const y2 = nb.y + 30;
      const mx = (x1 + x2) / 2;
      return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
    }

    // Standard left-to-right connection
    const x1 = na.x + 130;
    const y1 = na.y + 30;
    const x2 = nb.x;
    const y2 = nb.y + 30;
    const mx = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
  };

  // Build accessible text description
  const diagramDesc = 'Diagrama de fluxo de dados Databricks Medallion. Fontes: Kafka Stream, REST API, PostgreSQL e Azure Synapse alimentam a camada RAW. RAW processa para Bronze Delta, Bronze para Silver Delta, Silver para Gold Delta. Gold e Silver alimentam Databricks ML. Gold alimenta BI (Power BI). ML alimenta REST API Serve e realimenta Gold. Unity Catalog governa todo o fluxo.';

  return (
    <section id="pipeline" className="pipeline container" aria-labelledby="pipeline-heading" data-screen-label="06 Pipeline">
      <div className="big-num" aria-hidden="true">/05</div>
      <div className="section-header">
        <span className="section-num" aria-hidden="true">/05 — TELEMETRIA</span>
        <h2 className="section-title" id="pipeline-heading">Pipeline<br />Databricks.</h2>
        <span className="section-jp" aria-hidden="true">リアルタイム · live stream</span>
      </div>
      <div className="reveal pipeline-frame">
        <div className="pipeline-header">
          <span>// databricks-workspace · medallion-architecture · SIMULAÇÃO DECORATIVA</span>
          <span className="live" aria-hidden="true"><span className="dot"></span>LIVE</span>
        </div>
        <div className="pipeline-canvas">
          <svg
            viewBox="0 0 960 420"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-labelledby="pipeline-svg-title"
            aria-describedby="pipeline-svg-desc"
          >
            <title id="pipeline-svg-title">Diagrama de Pipeline Medallion (Decorativo)</title>
            <desc id="pipeline-svg-desc">{diagramDesc}</desc>

            {/* Unity Catalog Governance Frame */}
            <g opacity="0.12" aria-hidden="true">
              <rect x="185" y="45" width="610" height="355" rx="6" fill="none" stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="490" y="390" textAnchor="middle" fill="var(--amber)" style={{fontFamily:'JetBrains Mono', fontSize: 9, letterSpacing: '0.22em', fontWeight: 'bold'}}>UNITY CATALOG GOVERNANCE &amp; SECURITY</text>
            </g>

            {/* layer labels */}
            <g aria-hidden="true">
              <text x="105" y="30" textAnchor="middle" className="node-sub" fill="currentColor" opacity="0.5" style={{fontFamily:'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em'}}>SOURCES</text>
              <text x="265" y="30" textAnchor="middle" className="node-sub" fill="currentColor" opacity="0.5" style={{fontFamily:'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em'}}>RAW</text>
              <text x="565" y="30" textAnchor="middle" className="node-sub" fill="currentColor" opacity="0.5" style={{fontFamily:'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em'}}>LAKEHOUSE (DELTA)</text>
              <text x="875" y="30" textAnchor="middle" className="node-sub" fill="currentColor" opacity="0.5" style={{fontFamily:'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em'}}>SERVE</text>
            </g>

            {/* edges */}
            <g aria-hidden="true">
              {EDGES.map(([a, b]) => (
                <path
                  key={`${a}-${b}`}
                  d={edgePath(a, b)}
                  className={`edge ${active.has(`${a}-${b}`) ? 'active' : ''}`}
                />
              ))}
            </g>

            {/* nodes */}
            <g aria-hidden="true">
              {NODES.map((n) => {
                const isActive = active.has(n.id);
                return (
                  <g key={n.id} transform={`translate(${n.x},${n.y})`}>
                    <rect
                      width="130" height="60" rx="2"
                      className={`node-box ${isActive ? 'active' : ''}`}
                      style={{ stroke: isActive ? n.color : undefined, filter: isActive ? `drop-shadow(0 0 8px ${n.color})` : 'none' }}
                    />
                    <circle
                      cx="10" cy="10" r="3"
                      fill={isActive ? n.color : 'var(--fg-dimmer)'}
                      style={{ filter: isActive ? `drop-shadow(0 0 4px ${n.color})` : 'none' }}
                    />
                    <text x="22" y="14" className="node-sub">{isActive ? 'RUNNING' : 'IDLE'}</text>
                    <text x="14" y="36" className="node-label">{n.label}</text>
                    <text x="14" y="50" className="node-sub">{n.sub}</text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
        <dl className="pipeline-stats" aria-label="Métricas de telemetria do pipeline (valores simulados)">
          <div className="pipeline-stat">
            <dt className="k">Registros Processados</dt>
            <dd className="v" style={{ color: 'var(--green)' }}>
              {stats.events.toLocaleString('pt-BR')}
            </dd>
          </div>
          <div className="pipeline-stat">
            <dt className="k">Taxa de Integridade</dt>
            <dd className="v" style={{ color: 'var(--lime)' }}>
              {stats.integrity.toFixed(3)}%
            </dd>
          </div>
          <div className="pipeline-stat">
            <dt className="k">Latência Média</dt>
            <dd className="v" style={{ color: 'var(--cyan)' }}>
              <span aria-label={`${stats.latency} milissegundos`}>{stats.latency}ms</span>
            </dd>
          </div>
          <div className="pipeline-stat">
            <dt className="k">Taxa de Ingestão</dt>
            <dd className="v" style={{ color: 'var(--lilac)' }}>
              <span aria-label={`${(stats.rate / 1000).toFixed(1)} mil por segundo`}>{(stats.rate / 1000).toFixed(1)}k/s</span>
            </dd>
          </div>
          <div className="pipeline-stat">
            <dt className="k">Spark Cluster CPU</dt>
            <dd className="v" style={{ color: 'var(--amber)' }}>
              {stats.cpu}%
            </dd>
          </div>
          <div className="pipeline-stat">
            <dt className="k">Alertas Ativos</dt>
            <dd className="v" style={{ color: stats.errors > 0 ? 'var(--green)' : 'var(--fg-dimmer)' }}>
              {stats.errors}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

window.Pipeline = Pipeline;
