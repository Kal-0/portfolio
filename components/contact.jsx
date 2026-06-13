// Contact + footer + marquee
function Marquee() {
  const items = ['eng. de dados', 'ciência de dados', 'fullstack dev', 'cloud · azure & aws', 'aprendizado rápido', 'tecnologias modernas', 'eng. de dados', 'ciência de dados', 'fullstack dev', 'cloud · azure & aws', 'aprendizado rápido', 'tecnologias modernas'];
  return (
    // Marquee is purely decorative — hidden from AT
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span className="marquee-item" key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const contacts = [
    {
      id: 'email',
      href: 'mailto:caiocesarbertarellihirata@gmail.com',
      text: 'caiocesarbertarellihirata@gmail.com',
      label: 'E-mail',
      ariaLabel: 'Enviar e-mail para caiocesarbertarellihirata@gmail.com',
      accent: 'var(--magenta)',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      )
    },
    {
      id: 'github',
      href: 'https://github.com/Kal-0',
      text: 'github.com/Kal-0',
      label: 'GitHub',
      ariaLabel: 'Perfil no GitHub: github.com/Kal-0 (abre em nova aba)',
      accent: 'var(--magenta)',
      target: '_blank',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
        </svg>
      )
    },
    {
      id: 'linkedin',
      href: 'https://linkedin.com/in/caio-cesar-bertarelli-hirata',
      text: 'linkedin.com/in/caio-cesar-bertarelli-hirata',
      label: 'LinkedIn',
      ariaLabel: 'Perfil no LinkedIn (abre em nova aba)',
      accent: 'var(--cyan)',
      target: '_blank',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect x="2" y="9" width="4" height="12"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      )
    },
    {
      id: 'whatsapp',
      href: 'tel:+5581999060232',
      text: '+55 81 999060232',
      label: 'Telefone',
      ariaLabel: 'Ligar para +55 81 999060232',
      accent: 'var(--lime)',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      )
    }
  ];

  const emailContact = contacts.find(c => c.id === 'email');
  const socials = contacts.filter(c => c.id !== 'email');

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading" data-screen-label="09 Contact">
      <div className="contact-inner container">
        <div className="reveal contact-eyebrow" aria-hidden="true">— vamos construir algo incrível juntos —</div>
        <h2 className="reveal delay-1 contact-title" id="contact-heading">
          <span className="row">Transformar dados em</span>
          <span className="row gr glitch" data-text="valor real." aria-hidden="true">valor real.</span>
          <span className="sr-only">valor real.</span>
        </h2>

        {/* E-mail Highlight Card */}
        <div className="reveal delay-2 contact-email-highlight">
          <div className="email-card">
            <div className="email-icon">{emailContact.icon}</div>
            <div className="email-details">
              <span className="email-label">Fale comigo diretamente:</span>
              <a href={emailContact.href} className="email-address">{emailContact.text}</a>
            </div>
            <button 
              className="email-copy-btn" 
              onClick={(e) => {
                navigator.clipboard.writeText(emailContact.text);
                const btn = e.currentTarget;
                const originalText = btn.innerText;
                btn.innerText = 'Copiado!';
                setTimeout(() => btn.innerText = originalText, 2000);
              }}
            >
              Copiar
            </button>
          </div>
        </div>

        <nav aria-label="Links de contato" className="reveal delay-3">
          <ul className="contact-links-expandable" role="list">
            {socials.map((c) => (
              <li key={c.id} role="listitem">
                <a
                  className="contact-item-expandable"
                  href={c.href}
                  target={c.target}
                  rel={c.target ? "noopener noreferrer" : undefined}
                  style={{ '--accent': c.accent }}
                  aria-label={c.ariaLabel}
                >
                  <div className="contact-icon">{c.icon}</div>
                  <span className="contact-label" aria-hidden="true">{c.label}:</span>
                  <span className="contact-text" aria-hidden="true">{c.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="reveal delay-2 contact-cta">
          <button onClick={() => window.print()} className="cta-download-btn" title="Salvar página como PDF" aria-label="Salvar Portfólio em PDF">
            Salvar Portfólio em PDF
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div>© {year} · Caio Cesar Bertarelli Hirata · <span className="jp" aria-hidden="true">平田</span></div>
      <div aria-hidden="true">built with coffee ☕ · code ✦</div>
      <div>v3.1.0 — sempre em constante desenvolvimento</div>
    </footer>
  );
}

window.Contact = Contact;
window.Marquee = Marquee;
window.Footer = Footer;
