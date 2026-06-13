// About section
function About() {
  return (
    <section id="about" className="about container" aria-labelledby="about-heading" data-screen-label="02 About">
      <div className="big-num" aria-hidden="true">/01</div>
      <div className="section-header">
        <span className="section-num" aria-hidden="true">/01 — IDENTIDADE</span>
        <h2 className="section-title" id="about-heading">Sobre o<br/>operador.</h2>
        <span className="section-jp" aria-hidden="true">自己紹介 · profile</span>
      </div>
      <div className="about-grid">
        <div className="reveal about-text">
          <p>
            Sou <span className="highlight">Eng. de Dados, Cientista de Dados e Fullstack</span> com sólida base em Ciência da Computação.
          </p>
          <p>
            Atuo na <span className="highlight">interseção entre engenharia de dados e desenvolvimento</span>:
            arquiteto soluções escaláveis de ponta a ponta, transformando dados complexos
            em valor real e acionável para o negócio.
          </p>
          <p>
            Apaixonado por <span className="highlight">aprendizado rápido e inovação</span>. Autodidata que busca
            constantemente aprofundar conhecimentos em novas tecnologias, metodologias ágeis
            e boas práticas de engenharia.
          </p>
        </div>
        <div className="reveal delay-2 about-card" role="region" aria-label="Informações de perfil">
          <div className="about-card-title" aria-hidden="true">// STATUS.YAML</div>
          <dl className="about-facts-list">
            <div className="fact-row">
              <dt className="k">Nome</dt>
              <dd className="v"><span className="ic" aria-hidden="true">▸</span>Caio Cesar Bertarelli Hirata</dd>
            </div>
            <div className="fact-row">
              <dt className="k">Função</dt>
              <dd className="v"><span className="ic" aria-hidden="true">▸</span>Data Engineer (Estágio)</dd>
            </div>
            <div className="fact-row">
              <dt className="k">Empresa</dt>
              <dd className="v"><span className="ic" aria-hidden="true">▸</span>Visagio · Out 2024</dd>
            </div>
            <div className="fact-row">
              <dt className="k">Formação</dt>
              <dd className="v"><span className="ic" aria-hidden="true">▸</span>CESAR School (8º período)</dd>
            </div>
            <div className="fact-row">
              <dt className="k">Stack Principal</dt>
              <dd className="v"><span className="ic" aria-hidden="true">▸</span>Python · SQL · Cloud</dd>
            </div>
            <div className="fact-row">
              <dt className="k">Idiomas</dt>
              <dd className="v"><span className="ic" aria-hidden="true">▸</span>PT-BR · EN (Fluente) · Español</dd>
            </div>
            <div className="fact-row">
              <dt className="k">Modo</dt>
              <dd className="v"><span className="ic" aria-hidden="true">▸</span><span style={{color:'var(--lime)'}}>APRENDENDO</span> — crescimento contínuo</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

window.About = About;
