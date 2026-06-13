// Projects - Areas of expertise and specific projects
const { useState, useEffect, useRef } = React;

const PROJECT_CATEGORIES = [
  {
    name: 'Engenharia de Dados',
    jp: 'データ',
    tag: 'Data Architecture',
    accent: 'var(--green)',
    items: [
      {
        id: 'dlt-medallion',
        title: 'Lakehouse Medallion (Databricks)',
        desc: 'Pipeline ETL incremental utilizando Delta Live Tables (DLT) e Auto Loader para processamento de streaming de eventos.',
        longDesc: 'Construção de um pipeline incremental de ponta a ponta no Azure Databricks. O projeto utiliza Auto Loader para capturar arquivos brutos de forma eficiente a partir de buckets de landing, processa os dados pelas tabelas Bronze, Silver e Gold em Delta Lake, e aplica governança unificada usando o Unity Catalog. Idealizado para lidar com volumes escaláveis com latência abaixo do segundo.',
        challenges: 'Processar streaming massivo de dados com latência inferior a um segundo, mantendo integridade transacional ACID, sem encarecer custos operacionais ou introduzir complexidade de gerenciamento de infraestrutura.',
        solutions: 'Desenho da arquitetura Medallion (Bronze/Silver/Gold) usando Delta Live Tables (DLT) para pipelines declarativos automatizados e Auto Loader para carregamento eficiente. Aplicação do Unity Catalog para governança de dados granular baseada em schemas.',
        img: 'screenshots/lakehouse_medallion.png',
        tech: ['Azure Databricks', 'Delta Live Tables', 'Auto Loader', 'Python', 'SQL', 'Unity Catalog'],
        metrics: [
          { k: 'SLA', v: '99.99%' },
          { k: 'Processamento', v: '150k msg/s' },
          { k: 'Tempo de Ingestion', v: '< 1s' }
        ]
      },
      {
        id: 'adf-pipeline',
        title: 'Orquestração de Dados (Azure Data Factory)',
        desc: 'Orquestração automatizada de fluxos de dados e cargas de trabalho ETL conectadas ao Azure Synapse.',
        longDesc: 'Criação de pipelines dinâmicos no Azure Data Factory para a movimentação e orquestração de cargas de trabalho híbridas de dados corporativos. Integração de fontes locais com o Azure Data Lake Storage, execução programada de notebooks do Databricks e validações de qualidade automática de dados pré-carregamento.',
        challenges: 'Sincronizar e carregar dados analíticos corporativos vindos de bancos transacionais legados locais de forma segura e paralela, evitando lentidão nos sistemas de produção.',
        solutions: 'Desenvolvimento de pipelines parametrizados dinâmicos e paralelizados no Azure Data Factory (ADF) integrados com gateways de auto-hospedagem (Self-hosted Integration Runtime). Orquestração do processamento de cargas ETL no Azure Synapse Analytics com validações automatizadas pós-carga.',
        img: 'screenshots/orquestracao_adf.png',
        tech: ['Azure Data Factory', 'Azure Synapse', 'REST APIs', 'SQL Server', 'Data Lakes'],
        metrics: [
          { k: 'Pipelines', v: 'Ativos' },
          { k: 'Validação', v: 'Automatizada' },
          { k: 'Tempo de Carga', v: '-40%' }
        ]
      }
    ]
  },
  {
    name: 'Ciência de Dados',
    jp: 'サイエンス',
    tag: 'Analytics & ML',
    accent: 'var(--cyan)',
    items: [
      {
        id: 'powerbi-dashboard',
        title: 'Dashboard Gerencial (Power BI)',
        desc: 'Painel corporativo dinâmico no Power BI utilizando DAX avançado para análise de lucratividade.',
        longDesc: 'Desenvolvimento de dashboard de Business Intelligence focado em tomada de decisão estratégica. Modelagem de dados dimensional no Power BI, programação de métricas complexas em DAX e integração com o Databricks para relatórios automatizados de margens financeiras e performance operacional.',
        challenges: 'Consolidar dados de faturamento complexos de múltiplos ERPs e moedas e apresentá-los com performance rápida para executivos C-level, lidando com cálculos volumosos sem gargalos no carregamento de tela.',
        solutions: 'Modelagem de dados em estrela (Star Schema) otimizada com tabelas dimensão e fatos claras no Power BI. Desenvolvimento de métricas avançadas em DAX com otimizações de cache de memória e conexão direta (DirectQuery) ao Databricks Gold.',
        img: 'screenshots/dashboard_pbi.png',
        tech: ['Power BI', 'DAX', 'Modelagem Dimensional', 'Databricks', 'SQL'],
        metrics: [
          { k: 'Decisões', v: 'Data-driven' },
          { k: 'Métricas DAX', v: 'Otimizadas' },
          { k: 'Atualização', v: 'Real-time' }
        ]
      },
      {
        id: 'predictive-churn',
        title: 'Modelagem de Churn de Clientes',
        desc: 'Modelagem preditiva em Python para detecção precoce de cancelamento de assinantes.',
        longDesc: 'Desenvolvimento de modelo supervisionado de Machine Learning para prever o risco de cancelamento (churn) de clientes. Análise exploratória de dados, engenharia de features a partir do data lake, treinamento de modelos usando XGBoost e deploy do pipeline de inferência em batch.',
        challenges: 'Identificar padrões ocultos de evasão de clientes a partir de grandes logs dispersos e variáveis inconsistentes de acessos para acionar o time comercial proativamente com antecedência.',
        solutions: 'Criação do pipeline de modelagem preditiva em Python com XGBoost. Engenharia de features personalizada nos históricos analíticos e estruturação das saídas preditivas direto no Lakehouse para automatizar alertas ao CRM corporativo.',
        img: 'screenshots/churn_clientes.png',
        tech: ['Python', 'Scikit-Learn', 'XGBoost', 'Pandas', 'Jupyter Notebook'],
        metrics: [
          { k: 'Acurácia', v: '91%' },
          { k: 'F1-Score', v: '0.88' },
          { k: 'Previsão', v: 'Batch Ingestion' }
        ]
      }
    ]
  },
  {
    name: 'Backend',
    jp: 'バックエンド',
    tag: 'Core Systems',
    accent: 'var(--lime)',
    items: [
      {
        id: 'springboot-api',
        title: 'API de Gerenciamento (Spring Boot)',
        desc: 'API RESTful escalável construída em Java/Spring Boot com segurança JWT integrada.',
        longDesc: 'Desenvolvimento de uma API corporativa robusta e escalável. Implementação de autenticação e autorização por papéis utilizando Spring Security e JWT, modelagem e mapeamento de entidades relacionais com JPA/Hibernate, e suporte técnico a transações concorrentes seguras.',
        challenges: 'Garantir a escalabilidade e a consistência transacional de um portal administrativo corporativo com alto fluxo concorrente de acessos, mantendo auditoria restrita e segurança nas requisições.',
        solutions: 'Desenvolvimento de API RESTful em Java/Spring Boot com Spring Security e JWT. Modelagem de dados relacional com Hibernate/JPA no PostgreSQL, com monitoramento ativo de conexões e tratamento avançado de concorrência.',
        img: 'screenshots/api_springboot.png',
        tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Hibernate'],
        metrics: [
          { k: 'API Rate', v: '99.9% Uptime' },
          { k: 'Segurança', v: 'Alta (JWT)' },
          { k: 'Banco', v: 'PostgreSQL' }
        ]
      },
      {
        id: 'django-notifications',
        title: 'Microserviço de Notificações (Django)',
        desc: 'Serviço de envio assíncrono com filas Redis e Django no gerenciamento de logs.',
        longDesc: 'Desenvolvimento de uma aplicação backend para processamento assíncrono de notificações de logs de auditoria e alertas de sistemas. Implementação em Python/Django, orquestração de filas com Celery e Redis para garantir a entrega rápida sem bloquear requisições principais.',
        challenges: 'Processar e distribuir centenas de milhares de alertas críticos de auditoria e telemetria sem engarrafar ou atrasar os serviços backend principais das operações.',
        solutions: 'Arquitetura desacoplada baseada em mensageria e filas. Desenvolvimento do microsserviço em Python/Django integrado com Celery para execução assíncrona de tarefas de envio e Redis como message broker de alta velocidade.',
        img: 'screenshots/django_notifications.png',
        tech: ['Python', 'Django', 'Redis', 'Celery', 'Docker', 'REST API'],
        metrics: [
          { k: 'Processamento', v: 'Assíncrono' },
          { k: 'Latência Fila', v: '< 50ms' },
          { k: 'Escopo', v: 'Microserviço' }
        ]
      }
    ]
  },
  {
    name: 'Frontend',
    jp: 'フロントエンド',
    tag: 'User Interface',
    accent: 'var(--amber)',
    items: [
      {
        id: 'react-admin',
        title: 'Dashboard Operacional (React)',
        desc: 'Painel administrativo moderno, responsivo e interativo com gráficos em tempo real.',
        longDesc: 'Construção de uma SPA (Single Page Application) responsiva de alta performance em React. Utilização de hooks customizados para gerenciamento de estado, consumo assíncrono de APIs REST, layouts flexíveis com CSS Grid/Flexbox e foco em acessibilidade e interface cibernética escura.',
        challenges: 'Criar uma interface web rica, responsiva e acessível para monitoramento em tempo real de sensores e pipelines operacionais, garantindo fluidez visual mesmo sob atualizações constantes de estado.',
        solutions: 'Desenvolvimento de uma SPA moderna em React usando React Hooks customizados e WebSockets para conexões ativas. Design do layout com Glassmorphism seguindo diretrizes WCAG 2.1 AA para acessibilidade universal.',
        img: 'screenshots/react_dashboard.png',
        tech: ['React', 'JavaScript', 'HTML5', 'Vanilla CSS', 'Responsividade', 'UX/UI'],
        metrics: [
          { k: 'Fidelidade UI', v: 'Premium' },
          { k: 'Design', v: 'Glassmorphism' },
          { k: 'Performance', v: 'Lightweight' }
        ]
      }
    ]
  },
  {
    name: 'Fullstack',
    jp: 'フルスタック',
    tag: 'End-to-End Solutions',
    accent: 'var(--lilac)',
    items: [
      {
        id: 'cisco-android',
        title: 'Monitor de Redes (Android)',
        desc: 'App Android nativo em Java para monitoramento de roteadores Cisco.',
        longDesc: 'Desenvolvimento de aplicativo móvel nativo para Android focado em monitoramento de redes corporativas. O app conecta-se a APIs de roteadores Cisco, exibindo status de portas, consumo de banda e gerando alertas sonoros em caso de falhas de link.',
        challenges: 'Acessar e interpretar a telemetria de roteadores locais de filiais distantes em um dispositivo móvel com rede instável, convertendo respostas SNMP complexas em alertas compreensíveis.',
        solutions: 'Desenvolvimento nativo em Java no Android SDK. Integração com APIs Cisco e gerenciamento de cache local persistente em SQLite para assegurar que dados históricos da rede estejam acessíveis mesmo offline.',
        img: 'screenshots/android_cisco.png',
        tech: ['Java', 'Android SDK', 'Cisco APIs', 'Mobile XML', 'OAuth 2.0'],
        metrics: [
          { k: 'Plataforma', v: 'Android Nativo' },
          { k: 'Conexão', v: 'Cisco APIs' },
          { k: 'Alertas', v: 'Tempo real' }
        ]
      },
      {
        id: 'fullstack-portal',
        title: 'Portal de Gestão Integrado',
        desc: 'Sistema completo unindo React no frontend, Django no backend e PostgreSQL.',
        longDesc: 'Desenvolvimento ponta a ponta de um portal interno corporativo. Backend robusto estruturado em Python/Django, frontend dinâmico construído em React, banco de dados PostgreSQL integrado e pipelines automatizados de exportação de dados analíticos.',
        challenges: 'Unificar o controle de acessos, registros operacionais e relatórios de auditoria de várias divisões da empresa em um sistema integrado, rápido, estável e livre de vazamento de dados.',
        solutions: 'Solução fullstack ponta a ponta com frontend React consumindo API REST Django no backend e persistência em PostgreSQL. Deployment conteinerizado com Docker garantindo consistência entre ambientes de desenvolvimento e produção.',
        img: 'screenshots/portal_gestao.png',
        tech: ['React', 'Django', 'PostgreSQL', 'Docker', 'REST API', 'JSON Web Tokens'],
        metrics: [
          { k: 'Arquitetura', v: 'Ponta a ponta' },
          { k: 'Segurança', v: 'JWT Auth' },
          { k: 'Deploy', v: 'Dockerized' }
        ]
      }
    ]
  }
];

// Focus trap hook for modal
function useFocusTrap(active) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active || !ref.current) return;
    const el = ref.current;
    const focusable = el.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    // Focus first element
    if (first) first.focus();
    const handleKey = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    el.addEventListener('keydown', handleKey);
    return () => el.removeEventListener('keydown', handleKey);
  }, [active]);
  return ref;
}

function Projects() {
  const [open, setOpen] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useFocusTrap(!!selectedProject);
  const prevFocusRef = useRef(null);

  const openModal = (proj, accent, triggerEl) => {
    prevFocusRef.current = triggerEl || document.activeElement;
    setSelectedProject({ ...proj, accent });
  };

  const closeModal = () => {
    setSelectedProject(null);
    // Restore focus to the element that triggered the modal
    if (prevFocusRef.current) {
      prevFocusRef.current.focus();
    }
  };

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const handleEsc = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [selectedProject]);

  // Prevent background scrolling when fullscreen project view is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleRowKey = (e, i) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(open === i ? -1 : i);
    }
  };

  return (
    <section id="projects" className="projects container" aria-labelledby="projects-heading" data-screen-label="04 Projects">
      <div className="big-num" aria-hidden="true">/03</div>
      <div className="section-header">
        <span className="section-num" aria-hidden="true">/03 — MISSÕES</span>
        <h2 className="section-title" id="projects-heading">Projetos &<br/>cases.</h2>
        <span className="section-jp" aria-hidden="true">プロジェクト · cases</span>
      </div>
      <div className="reveal project-list" role="list">
        {PROJECT_CATEGORIES.map((p, i) => {
          const panelId = `project-panel-${i}`;
          const rowId = `project-row-${i}`;
          const isOpen = open === i;
          return (
            <React.Fragment key={p.name}>
              <div
                id={rowId}
                className={`project-row ${isOpen ? 'expanded-row' : ''}`}
                style={{ '--accent': p.accent }}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                onKeyDown={(e) => handleRowKey(e, i)}
              >
                <div className="project-num" aria-hidden="true">/0{i + 1}</div>
                <div className="project-name">
                  {p.name}
                  <span className="jp" aria-hidden="true">{p.jp}</span>
                </div>
                <div className="project-tag">{p.tag}</div>
                <div className="project-tech">
                  <span>{p.items.length} {p.items.length === 1 ? 'case' : 'cases'}</span>
                </div>
                <div className="project-arrow" aria-hidden="true">
                  {isOpen ? '— fechar ↑' : 'ver cases ↓'}
                </div>
                <div className="click-indicator" aria-hidden="true">
                  [ clique para ver projetos ▾ ]
                </div>
              </div>
              <div
                id={panelId}
                role="region"
                aria-labelledby={rowId}
                hidden={!isOpen}
              >
                {isOpen && (
                  <div className="project-detail" style={{ '--accent': p.accent, display: 'block' }}>
                    <div className="project-grid" role="list">
                      {p.items.map((proj) => (
                        <div
                          className="project-card"
                          key={proj.id}
                          role="listitem"
                          tabIndex={0}
                          aria-label={`${proj.title} — ${proj.desc}. Pressione Enter para ver detalhes.`}
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(proj, p.accent, e.currentTarget);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              e.stopPropagation();
                              openModal(proj, p.accent, e.currentTarget);
                            }
                          }}
                        >
                          <div className="project-card-img-wrapper">
                            <img src={proj.img} alt={`Screenshot do projeto ${proj.title}`} className="project-card-img" />
                          </div>
                          <div className="project-card-info">
                            <h4 className="project-card-title">{proj.title}</h4>
                            <p className="project-card-desc">{proj.desc}</p>
                            <div className="project-card-action" aria-hidden="true">
                              <span>Ver case completo</span>
                              <span>→</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* Fullscreen Project View */}
      {selectedProject && (
        <div
          ref={modalRef}
          className="project-fullscreen-view"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fullscreen-title"
          style={{ '--accent': selectedProject.accent }}
        >
          <button
            className="project-fullscreen-back"
            onClick={closeModal}
            aria-label={`Voltar para a lista de projetos. Fechar detalhes de ${selectedProject.title}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            <span>Voltar para Projetos</span>
          </button>
          
          <div className="project-fullscreen-grid">
            {/* Coluna Esquerda: Imagem e Métricas */}
            <div className="project-fullscreen-left">
              <div className="project-fullscreen-image-wrapper">
                <img 
                  src={selectedProject.img} 
                  alt={`Imagem ilustrativa do projeto ${selectedProject.title}`} 
                  className="project-fullscreen-image" 
                />
              </div>
              
              <div>
                <h4 className="project-fullscreen-tech-title">Métricas e Resultados</h4>
                <dl className="project-fullscreen-metrics">
                  {selectedProject.metrics.map((m) => (
                    <div className="modal-metric-card" key={m.k}>
                      <dt className="k">{m.k}</dt>
                      <dd className="v">{m.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            
            {/* Coluna Direita: Informações e Tecnologias */}
            {/* Coluna Direita: Informações e Tecnologias */}
            <div className="project-fullscreen-right">
              <div className="project-fullscreen-header">
                <h3 className="project-fullscreen-title" id="fullscreen-title">
                  {selectedProject.title}
                </h3>
                <a 
                  href="https://github.com/Kal-0" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-github-link"
                  aria-label={`Ver repositório do projeto ${selectedProject.title} no GitHub`}
                  title="Ver no GitHub"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  <span>Ver no GitHub</span>
                </a>
              </div>
              
              <p className="project-fullscreen-long-desc">
                {selectedProject.longDesc}
              </p>
              
              <h4 className="project-fullscreen-tech-title">Tecnologias Utilizadas</h4>
              <div className="project-fullscreen-tech-list" role="list" aria-label="Tecnologias">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="tech-badge" role="listitem">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {(selectedProject.challenges || selectedProject.solutions) && (
            <div className="project-fullscreen-bottom-section">
              {selectedProject.challenges && (
                <div className="project-fullscreen-section">
                  <h4 className="project-fullscreen-tech-title">Desafios</h4>
                  <p className="project-fullscreen-long-desc sub-desc">
                    {selectedProject.challenges}
                  </p>
                </div>
              )}
              
              {selectedProject.solutions && (
                <div className="project-fullscreen-section">
                  <h4 className="project-fullscreen-tech-title">Soluções & Arquitetura</h4>
                  <p className="project-fullscreen-long-desc sub-desc">
                    {selectedProject.solutions}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

window.Projects = Projects;
