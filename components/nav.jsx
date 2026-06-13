// Navigation bar
function Nav({ theme, toggleTheme }) {
  const links = [
    { num: '01', label: 'Sobre', href: '#about' },
    { num: '02', label: 'Stack', href: '#stack' },
    { num: '03', label: 'Projetos', href: '#projects' },
    { num: '04', label: 'Experiência', href: '#experience' },
    { num: '05', label: 'Pipeline', href: '#pipeline' },
    { num: '06', label: 'Contato', href: '#contact' },
  ];
  return (
    <nav className="nav" aria-label="Navegação principal">
      <div className="nav-logo" id="nav-logo" aria-hidden="true">
        <span className="sq" aria-hidden="true"></span>
        <span>CAIO.HIRATA<span style={{color: 'var(--magenta)'}} aria-hidden="true">_</span></span>
      </div>
      <div className="nav-links" role="list">
        {links.map((l) => (
          <a key={l.num} className="nav-link" href={l.href} role="listitem">
            <span className="num" aria-hidden="true">{l.num}.</span>{l.label}
          </a>
        ))}
      </div>
      <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
          title={theme === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
        >
          {theme === 'dark' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5.6 5.6L4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4"/></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          )}
        </button>
      </div>
    </nav>
  );
}

window.Nav = Nav;
