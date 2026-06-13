// Easter eggs
const { useState, useEffect, useRef } = React;

function EasterEggs({ logoClicks }) {
  const [konami, setKonami] = useState(false);
  const [dbSecret, setDbSecret] = useState(false);
  const [logoEgg, setLogoEgg] = useState(false);
  const seq = useRef([]);
  const typed = useRef('');

  useEffect(() => {
    const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    const onKey = (e) => {
      seq.current = [...seq.current, e.key].slice(-KONAMI.length);
      if (KONAMI.every((k, i) => seq.current[i]?.toLowerCase() === k.toLowerCase())) {
        setKonami(true);
        seq.current = [];
      }
      // Type "databricks"
      if (e.key.length === 1) {
        typed.current = (typed.current + e.key.toLowerCase()).slice(-10);
        if (typed.current.endsWith('databricks')) {
          setDbSecret(true);
          typed.current = '';
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (logoClicks >= 7) setLogoEgg(true);
  }, [logoClicks]);

  const ASCII = `
    ╔══════════════════════════════════════╗
    ║   ⊂(◉‿◉)つ  CHEAT MODE ACTIVATED     ║
    ║                                      ║
    ║   +99  data engineering points       ║
    ║   +∞   coffee resistance             ║
    ║   +1   konami master badge           ║
    ╚══════════════════════════════════════╝`;

  const DELTA_ART = `
           /\\
          /  \\
         / /\\ \\
        / /  \\ \\
       / /____\\ \\
      /__________\\
      
     Delta Lakehouse`;

  const LOGO_ART = `
   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
   ▓                  ▓
   ▓    [SEKRIT]      ▓
   ▓    7 cliques.    ▓
   ▓    Bem-vindo,    ▓
   ▓    iniciado.     ▓
   ▓                  ▓
   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`;

  return (
    <>
      {konami && (
        <div className="egg-overlay" onClick={() => setKonami(false)}>
          <div className="egg-content">
            <pre className="egg-art">{ASCII}</pre>
            <div className="egg-msg">⬆⬆⬇⬇⬅➡⬅➡ B A</div>
            <div className="egg-sub">Konami code detectado. Modo desenvolvedor desbloqueado.</div>
            <div className="egg-close">[ qualquer tecla para fechar ]</div>
          </div>
        </div>
      )}
      {dbSecret && (
        <div className="egg-overlay" onClick={() => setDbSecret(false)}>
          <div className="egg-content">
            <pre className="egg-art" style={{color: 'var(--cyan)'}}>{DELTA_ART}</pre>
            <div className="egg-msg">▲ Delta Lakehouse Unlocked ▲</div>
            <div className="egg-sub">Você digitou o segredo do lago de dados.<br/>
            Medallion Architecture em ação: Bronze, Silver e Gold em perfeita sincronia!</div>
            <div className="egg-close">[ clique para fechar ]</div>
          </div>
        </div>
      )}
      {logoEgg && (
        <div className="egg-overlay" onClick={() => setLogoEgg(false)}>
          <div className="egg-content">
            <pre className="egg-art" style={{color: 'var(--lime)'}}>{LOGO_ART}</pre>
            <div className="egg-msg">🔑 secret unlocked</div>
            <div className="egg-sub">Você é uma das poucas pessoas que clicou 7x no logo. Tem bom gosto.</div>
            <div className="egg-close">[ clique para fechar ]</div>
          </div>
        </div>
      )}
    </>
  );
}

function KonamiHint() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 8000);
    const t2 = setTimeout(() => setShow(false), 12000);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);
  if (!show) return null;
  return (
    <div className="konami-flash">
      ⬆⬆⬇⬇ ⬅➡⬅➡ BA · ou digite "databricks"
    </div>
  );
}

window.EasterEggs = EasterEggs;
window.KonamiHint = KonamiHint;
