// Services section - reuses the articles cards layout
const SERVICES = [
  {
    cat: 'Infraestrutura',
    date: 'Engenharia de Dados',
    title: 'Engenharia de Dados & ETL',
    excerpt: 'Construção de pipelines de dados robustos, ingestão automatizada de arquivos e modelagem de tabelas em padrão Medallion (Bronze, Silver, Gold).',
    glyph: 'DE'
  },
  {
    cat: 'Modelagem & Analytics',
    date: 'Ciência de Dados',
    title: 'Ciência de Dados & BI',
    excerpt: 'Modelagem preditiva, análise estatística de dados e criação de dashboards gerenciais de alto impacto no Power BI (DAX).',
    glyph: 'DS'
  },
  {
    cat: 'Fullstack',
    date: 'Desenvolvimento Web',
    title: 'Desenvolvimento Web & Software',
    excerpt: 'Desenvolvimento de software personalizado e sistemas web utilizando tecnologias como Python (Django), Java (Spring Boot) e React.',
    glyph: 'WD'
  },
  {
    cat: 'Dados',
    date: 'Banco de Dados',
    title: 'Consultoria de Banco de Dados',
    excerpt: 'Modelagem de dados, otimização de consultas SQL e segurança de bancos de dados relacionais para ambientes corporativos.',
    glyph: 'DB'
  },
  {
    cat: 'Qualidade',
    date: 'Teste de Software',
    title: 'QA & Teste de Software',
    excerpt: 'Implementação de rotinas de testes de software integrados e validações funcionais para garantir a estabilidade e a qualidade do código.',
    glyph: 'QA'
  },
  {
    cat: 'Suporte',
    date: 'Infraestrutura de TI',
    title: 'Consultoria de TI & Redes',
    excerpt: 'Suporte técnico em infraestrutura de TI, administração de redes (Cisco) e consultoria técnica especializada para negócios.',
    glyph: 'IT'
  },
];

function Services() {
  return (
    <section id="services" className="articles container" aria-labelledby="services-heading" data-screen-label="08 Services">
      <div className="big-num" aria-hidden="true">/07</div>
      <div className="section-header">
        <span className="section-num" aria-hidden="true">/07 — SOLUÇÕES</span>
        <h2 className="section-title" id="services-heading">Serviços &<br/>soluções.</h2>
        <span className="section-jp" aria-hidden="true">サービス · services</span>
      </div>
      <div className="articles-grid" role="list" aria-label="Serviços oferecidos">
        {SERVICES.map((s, i) => (
          <article
            className="reveal article-card service-card"
            key={s.title}
            style={{ transitionDelay: `${(i % 3) * 0.06}s` }}
            role="listitem"
            aria-label={s.title}
          >
            <div className="article-thumb" aria-hidden="true">
              <div className="article-thumb-glyph">{s.glyph}</div>
            </div>
            <div className="article-meta" aria-hidden="true">
              <span className="cat">{s.cat}</span>
              <span>·</span>
              <span>{s.date}</span>
            </div>
            <h3 className="article-title">{s.title}</h3>
            <p className="article-excerpt">{s.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

window.Services = Services;
