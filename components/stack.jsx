// Stack section
const STACK = [
  {
    cat: '[01] Data & Cloud',
    name: 'Cloud & Data',
    accent: 'var(--amber)',
    iconLabel: 'Ícone de banco de dados e nuvem',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 8, color: 'var(--accent)', verticalAlign: 'middle'}} aria-hidden="true" focusable="false">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>
      </svg>
    ),
    items: ['Azure Databricks', 'Azure Data Factory', 'Microsoft Fabric', 'Microsoft Azure', 'AWS', 'Data Architecture', 'Data Lakes', 'ETL', 'Power BI', 'DAX']
  },
  {
    cat: '[02] Software Engineering',
    name: 'Development',
    accent: 'var(--green)',
    iconLabel: 'Ícone de código',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 8, color: 'var(--accent)', verticalAlign: 'middle'}} aria-hidden="true" focusable="false">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    items: ['Python', 'Java', 'C (Linguagem)', 'SQL', 'Spring Boot', 'Django', 'Back-End Web', 'Front-End (HTML/CSS)', 'Android']
  },
  {
    cat: '[03] Fundamentos & Redes',
    name: 'Foundations',
    accent: 'var(--cyan)',
    iconLabel: 'Ícone de servidor',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 8, color: 'var(--accent)', verticalAlign: 'middle'}} aria-hidden="true" focusable="false">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
        <line x1="6" y1="6" x2="6.01" y2="6"/>
        <line x1="6" y1="18" x2="6.01" y2="18"/>
      </svg>
    ),
    items: ['Cisco Networking', 'Network Administration', 'Prog. Orientada a Objetos', 'Estruturas de Dados', 'Algoritmos', 'Arquitetura de Computadores', 'Metodologias Ágeis']
  },
  {
    cat: '[04] Idiomas & Soft Skills',
    name: 'Languages & Skills',
    accent: 'var(--lime)',
    iconLabel: 'Ícone de idiomas globais',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 8, color: 'var(--accent)', verticalAlign: 'middle'}} aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    items: ['Inglês (Fluente/ESL)', 'Espanhol (Intermediário)', 'Japonês (Básico)', 'Estratégia', 'Aprendizado Rápido', 'Autodidata']
  },
];

function Stack() {
  return (
    <section id="stack" className="stack" aria-labelledby="stack-heading" data-screen-label="03 Stack">
      <div className="container">
        <div className="big-num" aria-hidden="true">/02</div>
        <div className="section-header">
          <span className="section-num" aria-hidden="true">/02 — ARSENAL</span>
          <h2 className="section-title" id="stack-heading">Stack &<br/>ferramentas.</h2>
          <span className="section-jp" aria-hidden="true">武器 · weapons</span>
        </div>
        <div className="stack-grid" role="list">
          {STACK.map((s, i) => (
            <div
              className="reveal stack-card"
              key={s.name}
              style={{ '--accent': s.accent, transitionDelay: `${(i % 4) * 0.05}s` }}
              role="listitem"
            >
              <div className="stack-card-head">
                <span className="stack-card-cat" aria-hidden="true">{s.cat}</span>
                <span className="stack-card-num" aria-hidden="true">/{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="stack-card-name" style={{ display: 'flex', alignItems: 'center' }}>
                {s.icon}
                <span>{s.name}</span>
              </h3>
              <ul className="stack-card-list" aria-label={`Tecnologias de ${s.name}`}>
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Stack = Stack;
