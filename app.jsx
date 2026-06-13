// Main app
const { useState, useEffect } = React;

function App() {
  const [theme, setTheme] = usePersistedState('caio-theme', 'dark');
  const [logoClicks, setLogoClicks] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useReveal();

  // Handle logo clicks
  useEffect(() => {
    const handler = () => setLogoClicks((c) => c + 1);
    const el = document.getElementById('nav-logo');
    if (el) el.addEventListener('click', handler);
    return () => { if (el) el.removeEventListener('click', handler); };
  });

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <>
      <CustomCursor />
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Marquee />
      <About />
      <Stack />
      <Projects />
      <Experience />
      <Pipeline />
      <Certs />
      <Services />
      <Contact />
      <Footer />
      <EasterEggs logoClicks={logoClicks} />
      <KonamiHint />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
