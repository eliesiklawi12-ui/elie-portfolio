
import Link from "next/link";
import "./globals.css";

const otherProjects = [
  {
    number: "02",
    name: "E-commerce Solutions",
    category: "Shopify & Web Development",
    description:
      "Modern e-commerce experiences with custom Shopify sections, responsive storefronts, product management, and tailored user interfaces.",
    stack: "Shopify · Liquid · JavaScript · CSS",
    href: "/projects/ecommerce",
  },
  {
    number: "03",
    name: "Frontend Development",
    category: "Web & Mobile Development",
    description:
      "Responsive and interactive web and mobile interfaces built with React, Next.js, TypeScript, and React Native.",
    stack: "React · Next.js · React Native · TypeScript",
    href: "/projects/frontend",
  },
  {
    number: "04",
    name: "Backend Development",
    category: "Server & API Development",
    description:
      "Backend systems, REST APIs, database integrations, authentication, and server-side functionality powering modern applications.",
    stack: "Node.js · Express · PostgreSQL · Firebase",
    href: "/projects/backend",
  },
  {
    number: "05",
    name: "Full-Stack Development",
    category: "End-to-End Application Development",
    description:
      "Complete digital applications combining responsive interfaces, backend services, databases, and API integrations.",
    stack: "React · Next.js · Node.js · Express · Firebase",
    href: "/projects/full-stack",
  },
  {
    number: "06",
    name: "Business Automation",
    category: "AI & Workflow Automation",
    description:
      "Automated business workflows that connect platforms, reduce repetitive tasks, and improve operational efficiency.",
    stack: "n8n · Make · APIs · AI",
    href: "/projects/automation",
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
          I’m Elie Seklawi, a developer passionate about building web
          applications, e-commerce experiences, and intelligent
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

      <section className="about section" id="about">
        <p className="eyebrow">01 / ABOUT ME</p>

        <h2>
          Turning ideas into
          <br />
          <span>functional digital products.</span>
        </h2>

        <p className="section-description">
          I combine development, problem-solving, and creativity to
          build digital solutions for businesses and users. From
          frontend interfaces to backend systems and automation,
          I enjoy working across the entire development process.
        </p>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / SELECTED WORK</p>

            <h2>
              Projects<span>.</span>
            </h2>
          </div>

          <p>Selected projects and case studies</p>
        </div>

        <Link
          href="/projects/fuel-go"
          className="featured-project project-clickable"
        >
          <div className="featured-project-heading">
            <div>
              <p className="project-category">
                01 / SENIOR PROJECT
              </p>

              <h3>Fuel&Go</h3>
            </div>

            <span className="featured-label">
              FEATURED PROJECT
            </span>
          </div>

          <p className="featured-description">
            An AI-powered fuel delivery and smart vehicle services
            application. Fuel&Go connects customers, drivers, and
            administrators through a mobile platform with fuel ordering,
            delivery tracking, scheduling, and intelligent fuel
            prediction.
          </p>

          <div className="featured-stack">
            React Native · Node.js · Express · Firebase ·
            Firebase Cloud Messaging · Google Maps
          </div>

          <div className="project-detail-link">
            View Case Study <span>↗</span>
          </div>
        </Link>

        <div className="project-list">
          {otherProjects.map((project) => (
            <Link
              href={project.href}
              className="project-card project-clickable"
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

                <span className="project-detail-link">
                  View Case Study <span>↗</span>
                </span>
              </div>

              <span className="project-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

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
            <p>n8n · Make · Git · Docker · OpenAI APIs</p>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">04 / LET’S CONNECT</p>

        <h2>
          Have a project
          <br />
          in mind?
        </h2>

        <p className="section-description">
          I’m open to opportunities, collaborations, and interesting
          projects.
        </p>

        <a
          href="mailto:elie.siklawi12@gmail.com"
          className="button primary"
        >
          Email me ↗
        </a>

        <a
          href="https://www.linkedin.com/in/elie-seklawi-a9380b21b/"
          className="social-link"
          target="_blank"
          rel="noreferrer"
        >
          Connect on LinkedIn ↗
        </a>
      </section>

      <footer>
        <a href="#top" className="logo">
          ELIE<span>.</span>
        </a>

        <p>Designed & built by Elie Seklawi © 2026</p>

        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
