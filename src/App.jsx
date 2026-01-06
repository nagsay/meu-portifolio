import React, { useState } from 'react';
import './App.css';

function App() {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  return (
    <div className="App">
      {/* Background Animado */}
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Navbar */}
      <nav className="navbar glass">
        <div className="logo">Jhenny<span className="dot">.</span>dev</div>
        <div className={`nav-links ${menuActive ? 'active' : ''}`}>
          <a href="#home" onClick={toggleMenu}>Home</a>
          <a href="#about" onClick={toggleMenu}>Sobre</a>
          <a href="#skills" onClick={toggleMenu}>Tech Stack</a>
          <a href="#projects" onClick={toggleMenu}>Projetos</a>
          <a href="#contact" onClick={toggleMenu} className="nav-btn">Contato</a>
        </div>
        <div className="hamburger" onClick={toggleMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content fade-up">
          <div className="image-wrapper">
            <div className="image-border">
              {/* Coloque sua foto como 'profile.jpg' na pasta public */}
              <img src="/profile.jpg" alt="Jhennifer Ferreira" className="profile-img" />
            </div>
            <div className="floating-badge">
              <span>Available to work</span>
            </div>
          </div>

          <span className="greeting-pill">✨ Full Stack & Mobile Developer</span>
          
          <h1 className="title-gradient">Jhennifer Ferreira</h1>
          
          <p className="hero-text">
            Transformo ideias complexas em <strong>Apps Android</strong> nativos e <strong>Sistemas Web</strong> escaláveis. Especialista em conectar a potência do Python com a elegância do React.
          </p>

          <div className="cta-group">
            <a href="#projects" className="btn-primary">Ver Portfólio</a>
            <a href="#contact" className="btn-secondary">Fale Comigo</a>
          </div>
        </div>
      </section>

      {/* Sobre Mim */}
      <section id="about" className="section container">
        <div className="about-grid">
          <div className="about-text">
             <h2 className="section-title">Minha Jornada</h2>
             <p>
               Formada em <strong>Desenvolvimento de Software pelo IFAM (Dez/2025)</strong>, sou uma desenvolvedora apaixonada por resolver problemas reais.
             </p>
             <p>
               Minha trajetória une o rigor técnico do back-end com a sensibilidade visual do front-end. Tenho experiência prática criando desde <strong>APIs RESTful</strong> complexas até interfaces móveis intuitivas.
             </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <h3>IFAM</h3>
              <span>Formação 2025</span>
            </div>
            <div className="stat-card">
              <h3>Full Stack</h3>
              <span>Web & Mobile</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS DETALHADAS */}
      <section id="skills" className="section container">
        <div className="section-header">
          <h2 className="section-title">Arsenal Tecnológico</h2>
          <p>Ferramentas e tecnologias que domino.</p>
        </div>

        <div className="skills-wrapper">
          
          {/* Categoria: Mobile */}
          <div className="skill-category">
            <div className="cat-header">
              <span className="cat-icon mobile-icon"><PhoneIcon /></span>
              <h3>Mobile Development</h3>
            </div>
            <div className="skill-list">
              <SkillItem name="Kotlin" level="Avançado" />
              <SkillItem name="Android Studio" level="IDE" />
              <SkillItem name="XML Layouts" level="Interface" />
              <SkillItem name="Jetpack Libraries" level="Modern" />
              <SkillItem name="Integração de APIs" level="Retrofit" />
            </div>
          </div>

          {/* Categoria: Front-end */}
          <div className="skill-category">
            <div className="cat-header">
              <span className="cat-icon web-icon"><CodeIcon /></span>
              <h3>Front-end Web</h3>
            </div>
            <div className="skill-list">
              <SkillItem name="React.js" level="Framework" />
              <SkillItem name="JavaScript (ES6+)" level="Logic" />
              <SkillItem name="HTML5 & CSS3" level="Core" />
              <SkillItem name="Styled Components" level="Style" />
              <SkillItem name="Responsividade" level="Mobile First" />
            </div>
          </div>

          {/* Categoria: Back-end */}
          <div className="skill-category">
            <div className="cat-header">
              <span className="cat-icon back-icon"><ServerIcon /></span>
              <h3>Back-end & Dados</h3>
            </div>
            <div className="skill-list">
              <SkillItem name="Python 3" level="Language" />
              <SkillItem name="Django" level="Framework" />
              <SkillItem name="Node.js" level="Básico" />
              <SkillItem name="API RESTful" level="Architecture" />
              <SkillItem name="MySQL / SQL" level="Database" />
            </div>
          </div>

           {/* Categoria: Ferramentas & Soft Skills */}
           <div className="skill-category">
            <div className="cat-header">
              <span className="cat-icon tools-icon"><ToolsIcon /></span>
              <h3>Tools & Soft Skills</h3>
            </div>
            <div className="skill-list">
              <SkillItem name="Git & GitHub" level="Versionamento" />
              <SkillItem name="Figma" level="Prototipagem" />
              <SkillItem name="Scrum / Kanban" level="Agile" />
              <SkillItem name="Comunicação" level="Soft Skill" />
              <SkillItem name="Resolução de Problemas" level="Soft Skill" />
            </div>
          </div>

        </div>
      </section>

      {/* Projetos */}
      <section id="projects" className="section container">
        <div className="section-header">
          <h2 className="section-title">Projetos em Destaque</h2>
        </div>

        <div className="grid-projects">
          {/* Projeto 1 */}
          <div className="project-card">
            <div className="card-image android-gradient">
              <PhoneIcon width={40} />
              <span>Mobile App</span>
            </div>
            <div className="card-content">
              <h3>FoodWaste Control</h3>
              <p>App Android nativo para gestão de despensa e receitas, focado na redução de desperdício alimentar.</p>
              <div className="tech-tags">
                <span>Kotlin</span>
                <span>XML</span>
                <span>Android</span>
              </div>
              <a href="https://github.com/SEU_USUARIO/food-waste" className="btn-link">Ver Código</a>
            </div>
          </div>

          {/* Projeto 2 */}
          <div className="project-card">
            <div className="card-image web-gradient">
               <ServerIcon width={40} />
               <span>Sistema Web</span>
            </div>
            <div className="card-content">
              <h3>Prontuário Disciplinar</h3>
              <p>Sistema completo de gestão escolar. Back-end em Django com painel administrativo seguro.</p>
              <div className="tech-tags">
                <span>Python</span>
                <span>Django</span>
                <span>React</span>
              </div>
              <a href="https://github.com/SEU_USUARIO/prontuario" className="btn-link">Ver Código</a>
            </div>
          </div>

          {/* Projeto 3 */}
          <div className="project-card">
            <div className="card-image design-gradient">
               <CodeIcon width={40} />
               <span>Front-end</span>
            </div>
            <div className="card-content">
              <h3>GameHub Portal</h3>
              <p>Interface moderna e imersiva para notícias de games, com animações e layout responsivo.</p>
              <div className="tech-tags">
                <span>JS</span>
                <span>CSS3</span>
                <span>UI/UX</span>
              </div>
              <a href="https://github.com/SEU_USUARIO/gamehub" className="btn-link">Ver Código</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contato */}
      <footer id="contact" className="main-footer">
        <div className="footer-container">
          <div className="footer-top">
            <h2 className="footer-title">Vamos trabalhar juntos?</h2>
            <p className="footer-subtitle">
              Estou disponível para propostas e colaborações. <br/>
              Entre em contato e vamos tirar sua ideia do papel.
            </p>
          </div>

          <div className="footer-links">
            {/* WhatsApp */}
            <a href="https://wa.me/5592995123194" target="_blank" rel="noreferrer" className="social-pill whatsapp">
              <WhatsappIcon />
              <span>WhatsApp</span>
            </a>
            
            {/* LinkedIn */}
            <a href="https://linkedin.com/in/SEU_LINKEDIN" target="_blank" rel="noreferrer" className="social-pill linkedin">
              <LinkedinIcon />
              <span>LinkedIn</span>
            </a>

            {/* GitHub */}
            <a href="https://github.com/SEU_USUARIO" target="_blank" rel="noreferrer" className="social-pill github">
              <GithubIcon />
              <span>GitHub</span>
            </a>

            {/* Email */}
            <a href="mailto:jhenniferferreira.dev@gmail.com" className="social-pill email">
              <EmailIcon />
              <span>Email</span>
            </a>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 Jhennifer Ferreira. Todos os direitos reservados.</p>
            <p className="made-with">Feito com ⚛️ React & 💜 Paixão</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Componentes Auxiliares (Ícones e Skills) ---

const SkillItem = ({ name, level }) => (
  <div className="skill-item">
    <div className="skill-info">
      <span className="skill-name">{name}</span>
      <span className="skill-level">{level}</span>
    </div>
    <div className="skill-bar">
      <div className="skill-progress"></div>
    </div>
  </div>
);

// --- Ícones SVG (Vetores Reais) ---
const PhoneIcon = ({width=24}) => (
  <svg width={width} height={width} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
);
const CodeIcon = ({width=24}) => (
  <svg width={width} height={width} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);
const ServerIcon = ({width=24}) => (
  <svg width={width} height={width} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
);
const ToolsIcon = ({width=24}) => (
  <svg width={width} height={width} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
);

// Logos de Redes Sociais
const WhatsappIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
);
const LinkedinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
);
const GithubIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
);
const EmailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);

export default App;