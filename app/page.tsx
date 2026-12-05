
import "./globals.css";

const projects = [
  {
    number: "01",
    name: "Fuel&Go",
    category: "AI-Powered Mobile Application",
    description:
      "A fuel delivery and smart vehicle services platform featuring order management, driver dashboards, scheduling, and AI-powered fuel prediction.",
    stack: "React Native · Node.js · Firebase · Google Maps",
  },
  {
    number: "02",
    name: "E-commerce Solutions",
    category: "Shopify & Web Development",
    description:
      "Modern e-commerce experiences with custom Shopify sections, responsive storefronts, product management, and tailored user interfaces.",
    stack: "Shopify · Liquid · JavaScript · CSS",
  },
  {
    number: "03",
    name: "Business Automation",
    category: "AI & Workflow Automation",
    description:
      "Automated business workflows that connect platforms, reduce repetitive tasks, and improve operational efficiency.",
    stack: "n8n · Make · APIs · AI",
  },
];

export default function Home() {
  return (
    <main id="top">
      <nav className="navbar">
        <a href="#top" className="logo">
          ELIE<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <p className="eyebrow">FULL-STACK DEVELOPER</p>

        <h1>
          Building digital
          <br />
          experiences that
          <br />
          <span>make an impact.</span>
        </h1>

        <p className="hero-description">
          I’m Elie Seklawi, a developer passionate about building
          web applications, e-commerce experiences, and intelligent
          automation solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="button primary">
            Explore my work ↗
          </a>

          <a href="#contact" className="button secondary">
            Get in touch
          </a>
        </div>

        <div className="hero-bottom">
          <span>WEB DEVELOPMENT</span>
          <span>AI & AUTOMATION</span>
          <span>ECOMMERCE</span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section" id="about">
        <p className="eyebrow">01 / ABOUT ME</p>

        <h2>
          Turning ideas into
          <br />
          <span>functional digital products.</span>
        </h2>

        <p className="section-description">
          I combine development, problem-solving, and creativity
          to build digital solutions for businesses and users.
          From frontend interfaces to backend systems and
          automation, I enjoy working across the entire
          development process.
        </p>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects section" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h2>
              Projects<span>.</span>
            </h2>
          </div>

          <p>Some things I’ve built</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
            >
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-content">
                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <p className="project-stack">
                  {project.stack}
                </p>
              </div>

              <span className="project-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills section">
        <p className="eyebrow">03 / MY TOOLKIT</p>

        <h2>Technologies I work with</h2>

        <div className="skills-grid">
          <div>
            <h3>Frontend</h3>
            <p>
              React · Next.js · TypeScript · JavaScript · CSS
            </p>
          </div>

          <div>
            <h3>Backend</h3>
            <p>
              Node.js · Express · REST APIs · PostgreSQL · Firebase
            </p>
          </div>

          <div>
            <h3>E-commerce</h3>
            <p>Shopify · Liquid · WordPress</p>
          </div>

          <div>
            <h3>Automation & Tools</h3>
            <p>
              n8n · Make · Git · Docker · OpenAI APIs
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact section" id="contact">
        <p className="eyebrow">04 / LET’S CONNECT</p>

        <h2>
          Have a project
          <br />
          in mind?
        </h2>

        <p className="section-description">
          I’m open to opportunities, collaborations, and
          interesting projects.
        </p>

        <div className="contact-links">
          <a
            href="mailto:elie.siklawi12@gmail.com"
            className="button primary"
          >
            Email me ↗
          </a>

          <a
            href="https://www.linkedin.com/in/elie-seklawi-a9380b21b/"
            className="button secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <a href="#top" className="logo">
          ELIE<span>.</span>
        </a>

        <p>
          Designed & built by Elie Seklawi © 2026
        </p>

        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
