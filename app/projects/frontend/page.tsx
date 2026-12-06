
import Link from "next/link";

const frontendSkills = [
  {
    number: "01",
    title: "React Development",
    description:
      "Building reusable, component-based user interfaces with React, focused on maintainability and smooth user experiences.",
  },
  {
    number: "02",
    title: "Next.js Applications",
    description:
      "Developing modern web applications using Next.js, including page routing, layouts, and optimized rendering.",
  },
  {
    number: "03",
    title: "Responsive Web Design",
    description:
      "Creating interfaces that adapt smoothly to desktop, tablet, and mobile screen sizes.",
  },
  {
    number: "04",
    title: "Interactive Interfaces",
    description:
      "Implementing interactive components, animations, navigation, forms, and dynamic user experiences.",
  },
  {
    number: "05",
    title: "Mobile App Development",
    description:
      "Developing cross-platform mobile applications with React Native for Android and iOS.",
  },
  {
    number: "06",
    title: "UI Implementation",
    description:
      "Transforming design concepts into structured, functional, and visually consistent frontend interfaces.",
  },
];

const technologies = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "JavaScript",
  "HTML",
  "CSS",
  "Tailwind CSS",
];

const frontendProjects = [
  {
    number: "01",
    title: "Fuel&Go",
    category: "Mobile Application",
    description:
      "A fuel delivery and smart vehicle services application featuring booking, order tracking, and dedicated user interfaces.",
    technologies: ["React Native", "JavaScript", "Firebase"],
    href: "/projects/fuel-go",
  },
  {
    number: "02",
    title: "E-commerce Solutions",
    category: "Web Development",
    description:
      "Responsive e-commerce storefronts, custom Shopify sections, product layouts, and brand-focused web experiences.",
    technologies: ["HTML", "CSS", "JavaScript", "Liquid"],
    href: "/projects/ecommerce",
  },
];

export default function FrontendPage() {
  return (
    <main className="case-study">
      <div className="case-study-container">
        <Link href="/#projects" className="case-back">
          ← Back to Projects
        </Link>

        <header className="case-hero">
          <p className="case-eyebrow">
            FRONTEND · WEB & MOBILE DEVELOPMENT
          </p>

          <h1>
            Frontend
            <br />
            <span>Development.</span>
          </h1>

          <p className="case-intro">
            Building modern, responsive, and interactive user
            interfaces for web and mobile applications. I focus
            on creating clean layouts, reusable components,
            and smooth experiences that connect design with
            functionality.
          </p>

          <div className="case-tags">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </header>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">01 / OVERVIEW</p>
            <h2>Interfaces built around people.</h2>
          </div>

          <div className="case-overview-grid">
            <div>
              <h3>The Approach</h3>
              <p>
                A good frontend should be visually consistent,
                easy to navigate, and responsive across devices.
                I build interfaces with attention to layout,
                usability, and the details that make an application
                feel complete.
              </p>
            </div>

            <div>
              <h3>My Work</h3>
              <p>
                My frontend experience includes web development,
                mobile application interfaces, e-commerce storefronts,
                reusable React components, and interactive features
                connected to backend services.
              </p>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">02 / CAPABILITIES</p>
            <h2>From components to complete interfaces.</h2>
            <p className="case-section-description">
              Frontend development focused on responsive design,
              usability, and functional user experiences.
            </p>
          </div>

          <div className="case-features">
            {frontendSkills.map((skill) => (
              <article key={skill.number}>
                <span>{skill.number}</span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section case-tech-section">
          <p className="case-eyebrow">03 / TECHNOLOGY</p>
          <h2>The tools behind the interface.</h2>

          <div className="case-tech-list">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">04 / SELECTED WORK</p>
            <h2>Frontend in real projects.</h2>
            <p className="case-section-description">
              A look at selected projects where frontend development
              plays an important role in the overall experience.
            </p>
          </div>

          <div className="case-features">
            {frontendProjects.map((project) => (
              <article key={project.number}>
                <span>{project.number}</span>
                <p className="case-eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="case-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <Link
                  href={project.href}
                  className="project-detail-link"
                >
                  View Project ↗
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">05 / THE OBJECTIVE</p>
            <h2>Designed to work everywhere.</h2>
          </div>

          <div className="case-overview-grid">
            <div>
              <h3>Responsive Experience</h3>
              <p>
                Build interfaces that maintain their structure,
                readability, and usability across different
                screen sizes and devices.
              </p>
            </div>

            <div>
              <h3>Functional Interface</h3>
              <p>
                Connect visual components with application logic,
                API data, and interactive features to create
                complete user experiences.
              </p>
            </div>
          </div>
        </section>

        <footer className="case-footer">
          <p>EXPLORE MORE</p>
          <Link href="/#projects">
            Back to the portfolio <span>↗</span>
          </Link>
        </footer>
      </div>
    </main>
  );
}
