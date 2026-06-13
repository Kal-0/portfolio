// Certifications
const CERTS = [
  { badge: 'IoT', name: 'Introduction to IoT', issuer: 'Cisco', year: '2026' },
  { badge: 'CP', name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025' },
  { badge: 'DBF', name: 'Databricks Fundamentals', issuer: 'Databricks', year: '2025' },
  { badge: 'AI', name: 'AWS Educate Intro to Generative AI', issuer: 'Amazon Web Services', year: '2025' },
  { badge: 'C101', name: 'AWS Educate Intro to Cloud 101', issuer: 'Amazon Web Services', year: '2025' },
];

function Certs() {
  return (
    <section id="certs" className="certs" aria-labelledby="certs-heading" data-screen-label="07 Certifications">
      <div className="container">
        <div className="big-num" aria-hidden="true">/06</div>
        <div className="section-header">
          <span className="section-num" aria-hidden="true">/06 — CONQUISTAS</span>
          <h2 className="section-title" id="certs-heading">Certificações<br/>& selos.</h2>
          <span className="section-jp" aria-hidden="true">資格 · credentials</span>
        </div>
        <ul className="cert-grid" role="list" aria-label="Lista de certificações">
          {CERTS.map((c, i) => (
            <li
              className="reveal cert-card"
              key={c.name}
              style={{ transitionDelay: `${(i % 3) * 0.05}s` }}
            >
              <div className="cert-badge" aria-hidden="true">{c.badge}</div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-issuer">{c.issuer}</div>
              <div className="cert-year">
                <time>Concluído em {c.year}</time>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

window.Certs = Certs;
