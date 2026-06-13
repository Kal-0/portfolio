// Hero with terminal boot sequence + glitch name
const { useState, useEffect, useRef } = React;

// Check user's motion preference
const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Hero() {
  return (
    <section
      id="main-content"
      className="hero"
      aria-labelledby="hero-heading"
      data-screen-label="01 Hero"
    >
      <div>
        <div className="hero-meta" aria-hidden="true">
          <span className="chip"><span className="dot"></span>Em constante aprendizado</span>
          <span className="chip magenta"><span className="dot"></span>Brasil</span>
        </div>
        <h1 className="hero-name" id="hero-heading">
          <span className="line glitch" data-text="CAIO" aria-hidden="true">CAIO</span>
          <span className="line accent glitch" data-text="HIRATA" aria-hidden="true">HIRATA</span>
          {/* Accessible text for screen readers */}
          <span className="sr-only">Caio Hirata</span>
        </h1>
        <div className="hero-subtitle" aria-label="Funções: Data Engineer, Cientista de Dados, Fullstack">
          <span>Data Engineer</span>
          <span className="sep" aria-hidden="true">/</span>
          <span>Cientista de Dados</span>
          <span className="sep" aria-hidden="true">/</span>
          <span>Fullstack</span>
        </div>
        <p className="hero-desc">
          Profissional com sólida base em <strong>Ciência da Computação</strong>, atuando na interseção
          entre <strong>engenharia de dados e desenvolvimento de software</strong>. Arquiteto soluções
          escaláveis de ponta a ponta, transformando dados complexos em valor real e acionável.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#projects">
            <span>Ver áreas de atuação</span>
            <span aria-hidden="true">→</span>
          </a>
          <a className="btn cyan" href="#contact">
            <span>Entrar em contato</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <BootTerminal />
    </section>
  );
}

const BOOT_SEQUENCE = [
  { type: 'cmd', text: '$ whoami' },
  { type: 'out', text: 'Consultoria de TI, Desenvolvimento de banco de dados, Suporte Técnico' },
  { type: 'cmd', text: '$ ls services/' },
  { type: 'out', text: 'Desenvolvimento de software personalizado | Desenvolvimento Web | Teste de software' },
  { type: 'cmd', text: '$ cat /etc/profile' },
  { type: 'out', text: 'role  : Data Engineer at Visagio (Estágio)' },
  { type: 'out', text: 'cloud : Azure (Databricks · Data Factory · Fabric) · AWS' },
  { type: 'out', text: 'tools : Python · Java · C · SQL · Spring Boot · Django' },
  { type: 'out', text: 'extra : Cisco Networking · POO · Estruturas de Dados · Algoritmos' },
  { type: 'cmd', text: '$ pipelines --status --all' },
  { type: 'info', text: '[INFO] connecting to databricks workspace...' },
  { type: 'ok',   text: '[OK]   Delta Live Tables active · Unity Catalog synced' },
  { type: 'ok',   text: '[OK]   SLA: 99.99% — pipelines operacionais (Simulação Decorativa)' },
  { type: 'warn', text: '[WARN] coffee.service: low — refill needed ☕' },
  { type: 'cmd', text: '$ ./say-hello.sh' },
  { type: 'magenta', text: '> Bem-vindo ao meu portfolio.' },
];

function BootTerminal() {
  const reduced = prefersReducedMotion();
  const [lines, setLines] = useState(reduced ? BOOT_SEQUENCE : []);
  const [currentLine, setCurrentLine] = useState('');
  const [step, setStep] = useState(reduced ? BOOT_SEQUENCE.length : 0);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (reduced) return; // skip animation entirely
    if (step >= BOOT_SEQUENCE.length) return;
    const seq = BOOT_SEQUENCE[step];
    const isCmd = seq.type === 'cmd';
    const delay = isCmd ? 350 : 150;
    let i = 0;
    let t;
    const speed = isCmd ? 35 : 8;
    const tick = () => {
      if (i <= seq.text.length) {
        setCurrentLine(seq.text.slice(0, i));
        i++;
        t = setTimeout(tick, speed + (isCmd ? Math.random() * 30 : 0));
      } else {
        setLines((ls) => [...ls, seq]);
        setCurrentLine('');
        setStep((s) => s + 1);
      }
    };
    const start = setTimeout(tick, delay);
    return () => { clearTimeout(t); clearTimeout(start); };
  }, [step, reduced]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines, currentLine]);

  const renderLine = (l, idx) => {
    if (l.type === 'cmd') {
      return <div className="terminal-line" key={idx}><span className="prompt">caio@hiratelli</span><span className="dim">:~$ </span><span className="cmd">{l.text.replace(/^\$ ?/, '')}</span></div>;
    }
    const cls = l.type === 'ok' ? 'ok' : l.type === 'warn' ? 'warn' : l.type === 'info' ? 'info' : l.type === 'primary' ? 'green' : l.type === 'magenta' ? 'magenta' : 'dim';
    return <div className="terminal-line" key={idx}><span className={cls}>{l.text}</span></div>;
  };

  const currentSeq = step < BOOT_SEQUENCE.length ? BOOT_SEQUENCE[step] : null;

  return (
    <div
      className="terminal"
      role="log"
      aria-live="polite"
      aria-label="Terminal de boot — sequência decorativa"
      aria-atomic="false"
    >
      <div className="terminal-bar" aria-hidden="true">
        <span className="terminal-dot dot-r"></span>
        <span className="terminal-dot dot-y"></span>
        <span className="terminal-dot dot-g"></span>
        <span className="terminal-title">— caio@hiratelli ~ /portfolio — zsh</span>
      </div>
      <div className="terminal-body" ref={bodyRef} aria-label="Saída do terminal">
        {lines.map(renderLine)}
        {currentSeq && (
          currentSeq.type === 'cmd' ? (
            <div className="terminal-line"><span className="prompt">caio@hiratelli</span><span className="dim">:~$ </span><span className="cmd">{currentLine.replace(/^\$ ?/, '')}</span><span className="cursor" aria-hidden="true"></span></div>
          ) : (
            <div className="terminal-line">
              <span className={currentSeq.type === 'ok' ? 'ok' : currentSeq.type === 'warn' ? 'warn' : currentSeq.type === 'info' ? 'info' : currentSeq.type === 'primary' ? 'green' : currentSeq.type === 'magenta' ? 'magenta' : 'dim'}>{currentLine}</span>
              <span className="cursor" aria-hidden="true"></span>
            </div>
          )
        )}
        {step >= BOOT_SEQUENCE.length && (
          <div className="terminal-line"><span className="prompt">caio@hiratelli</span><span className="dim">:~$ </span><span className="cursor" aria-hidden="true"></span></div>
        )}
      </div>
    </div>
  );
}

window.Hero = Hero;
