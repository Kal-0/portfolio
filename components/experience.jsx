// Experience timeline
const EXPERIENCE = [
  {
    date: 'Out de 2024 — Atualmente',
    role: 'Data Engineer',
    company: 'Visagio · Estágio',
    desc: 'Desenvolvimento prático em engenharia de dados. Trabalhando com pipelines, ETL, e infraestrutura de dados. Adquirindo experiência hands-on em processamento de dados em larga escala e boas práticas da indústria.',
    tech: ['Python', 'SQL', 'ETL', 'Data Architecture']
  },
  {
    date: 'Jul de 2022 — Atualmente',
    role: 'Bacharelado em Computer Science',
    company: 'CESAR School',
    desc: '8º período. Formação sólida em ciência da computação com foco em algoritmos, estruturas de dados, arquitetura de computadores e metodologias ágeis. Desenvolvendo competências em engenharia de software e análise de sistemas.',
    tech: ['Algoritmos', 'Estruturas de Dados', 'POO', 'Arquitetura']
  },
  {
    date: 'Fev de 2022 — Jun de 2022',
    role: 'Bacharelado em Computer Science',
    company: 'UNIFG',
    desc: 'Fundação em ciência da computação. Disciplinas de programação, lógica digital e fundamentos de sistemas computacionais.',
    tech: ['Programação', 'Lógica Digital', 'Fundamentos']
  },
  {
    date: 'Fev de 2019 — Dez de 2021',
    role: 'Curso Técnico Integrado',
    company: 'Escola Técnica Estadual Advogado David Gil Rodrigues',
    desc: 'Análise e Desenvolvimento de Sistemas. Primeiro contato com desenvolvimento profissional. Monitor estadual de matemática. Aprendizado em tecnologias e boas práticas de desenvolvimento.',
    tech: ['Desenvolvimento', 'Sistemas', 'Programação']
  },
];

function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-heading" data-screen-label="05 Experience">
      <div className="container">
        <div className="big-num" aria-hidden="true">/04</div>
        <div className="section-header">
          <span className="section-num" aria-hidden="true">/04 — HISTÓRICO</span>
          <h2 className="section-title" id="experience-heading">Experiência<br/>profissional.</h2>
          <span className="section-jp" aria-hidden="true">経歴 · career log</span>
        </div>
        <ol className="timeline" aria-label="Histórico profissional e acadêmico">
          {EXPERIENCE.map((e, i) => (
            <li className="reveal timeline-item" key={i} style={{ paddingLeft: 24 }}>
              <div className="timeline-date">
                <time>{e.date}</time>
              </div>
              <div>
                <h3 className="timeline-role">{e.role}</h3>
                <div className="timeline-company">{e.company}</div>
                <p className="timeline-desc">{e.desc}</p>
                <ul className="timeline-tech" aria-label={`Tecnologias: ${e.tech.join(', ')}`}>
                  {e.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

window.Experience = Experience;
