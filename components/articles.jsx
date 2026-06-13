// Articles / blog
const ARTICLES = [
  {
    cat: 'Lakehouse',
    date: '2025 · 11 min',
    title: 'Iceberg na prática: do POC ao petabyte',
    excerpt: 'Como migramos um data lake legado em Parquet+Hive para Iceberg em produção sem janela de manutenção — e o que aprendi sobre compaction policies.',
    glyph: 'IB'
  },
  {
    cat: 'MLOps',
    date: '2025 · 8 min',
    title: 'Drift detection sem dor: 4 padrões testados',
    excerpt: 'Comparativo prático de Evidently, Whylogs, Soda e abordagem caseira para monitorar drift de features em modelos críticos.',
    glyph: 'ML'
  },
  {
    cat: 'AWS',
    date: '2024 · 14 min',
    title: 'EMR Serverless: o cluster que não acordou de noite',
    excerpt: 'Reduzimos 42% do custo de processamento Spark em 30 dias. Spoiler: não é só "trocar pra serverless" — tem armadilha de billing.',
    glyph: '∑'
  },
  {
    cat: 'Streaming',
    date: '2024 · 9 min',
    title: 'Exactly-once com Kafka + Spark: o guia honesto',
    excerpt: 'Garantia de entrega única em pipelines de pagamento. Por que "exactly-once" é uma promessa frágil sem idempotência no sink.',
    glyph: '⟲'
  },
  {
    cat: 'Otaku Dev',
    date: '2024 · 5 min',
    title: 'Animes que ensinam engenharia de sistemas',
    excerpt: 'Pequeno ensaio sobre o que Steins;Gate, Ghost in the Shell e Serial Experiments Lain dizem sobre arquitetura distribuída.',
    glyph: '夢'
  },
  {
    cat: 'Carreira',
    date: '2023 · 7 min',
    title: 'De Analyst para Data Engineer em 18 meses',
    excerpt: 'Roteiro real, sem fórmula mágica, do que estudei, dos projetos que fiz no trabalho atual e dos erros que repetiria com prazer.',
    glyph: '→'
  },
];

function Articles() {
  return (
    <section id="articles" className="articles container" data-screen-label="08 Articles">
      <div className="big-num">/07</div>
      <div className="section-header">
        <span className="section-num">/07 — ESCRITOS</span>
        <h2 className="section-title">Artigos &<br/>anotações.</h2>
        <span className="section-jp">記事 · writing</span>
      </div>
      <div className="articles-grid">
        {ARTICLES.map((a, i) => (
          <article className="reveal article-card" key={a.title} style={{ transitionDelay: `${(i % 3) * 0.06}s` }}>
            <div className="article-thumb">
              <div className="article-thumb-glyph">{a.glyph}</div>
            </div>
            <div className="article-meta">
              <span className="cat">{a.cat}</span>
              <span>·</span>
              <span>{a.date}</span>
            </div>
            <h3 className="article-title">{a.title}</h3>
            <p className="article-excerpt">{a.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

window.Articles = Articles;
