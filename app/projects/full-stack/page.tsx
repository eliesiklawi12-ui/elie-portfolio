
import Link from "next/link";

export default function FullStackDevelopmentPage() {
  return (
    <main className="case-study">
      <div className="case-study-container">
        <Link href="/" className="case-back">
          ← Back to Home
        </Link>

        <section className="case-hero">
          <p className="case-eyebrow">FULL-STACK DEVELOPMENT</p>

          <h1>
            Complete digital
            <br />
            products.
            <br />
            <span>From front to back.</span>
          </h1>

          <p className="case-intro">
            Building end-to-end digital applications by connecting
            intuitive user interfaces, powerful backend systems,
            databases, and third-party services.
          </p>

          <div className="case-tags">
            <span>Frontend</span>
            <span>Backend</span>
            <span>Database</span>
            <span>Integration</span>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">01 — OVERVIEW</p>

          <h2 className="case-section-heading">
            One connected application.
          </h2>

          <div className="case-overview-grid">
            <div>
              <p>
                Full-stack development brings together the different
                layers of an application to create a complete and
                functional digital experience.
              </p>

              <p>
                My approach combines frontend development,
                server-side logic, database management, and API
                integrations to build applications that work
                smoothly from the user interface to the underlying
                data.
              </p>
            </div>

            <div>
              <p className="case-eyebrow">DEVELOPMENT AREAS</p>

              <ul className="case-features">
                <li>Frontend interfaces and user experience</li>
                <li>Backend logic and API development</li>
                <li>Database design and integration</li>
                <li>Authentication and user management</li>
                <li>External services and API connections</li>
                <li>Responsive web and mobile applications</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">02 — THE APPLICATION STACK</p>

          <h2 className="case-section-heading">
            Every layer has a purpose.
          </h2>

          <div className="case-features">
            <article>
              <h3>01 / Frontend</h3>
              <p>
                Developing responsive and interactive interfaces
                that allow users to navigate, submit information,
                and interact with application features.
              </p>
              <p className="project-stack">
                React · Next.js · React Native · TypeScript
              </p>
            </article>

            <article>
              <h3>02 / Backend</h3>
              <p>
                Building application logic, API endpoints,
                validation, and server-side functionality that
                processes requests and connects application
                components.
              </p>
              <p className="project-stack">
                Node.js · Express.js · REST APIs
              </p>
            </article>

            <article>
              <h3>03 / Database</h3>
              <p>
                Organizing and managing application data,
                connecting backend services to databases,
                and supporting reliable data operations.
              </p>
              <p className="project-stack">
                PostgreSQL · Firebase · MongoDB
              </p>
            </article>

            <article>
              <h3>04 / Integrations</h3>
              <p>
                Connecting applications with external platforms
                and services to extend functionality and support
                real-world workflows.
              </p>
              <p className="project-stack">
                Google Maps · FCM · OpenAI APIs
              </p>
            </article>
          </div>
        </section>

        <section className="case-section case-tech-section">
          <p className="case-eyebrow">03 — TECHNOLOGY</p>

          <h2 className="case-section-heading">
            Technologies across the stack.
          </h2>

          <div className="case-tech-list">
            <span>React</span>
            <span>Next.js</span>
            <span>React Native</span>
            <span>TypeScript</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>PostgreSQL</span>
            <span>Firebase</span>
            <span>MongoDB</span>
            <span>REST APIs</span>
            <span>Git</span>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">04 — SELECTED PROJECT</p>

          <h2 className="case-section-heading">
            Fuel&Go
          </h2>

          <p className="case-intro">
            An AI-powered fuel delivery and smart vehicle services
            application developed as a senior project.
          </p>

          <div className="case-overview-grid">
            <div>
              <p className="case-eyebrow">FULL-STACK COMPONENTS</p>

              <ul className="case-features">
                <li>React Native mobile application</li>
                <li>Node.js and Express backend</li>
                <li>Firebase Realtime Database</li>
                <li>Firebase Cloud Messaging</li>
                <li>Google Maps integration</li>
                <li>Fuel prediction and booking features</li>
              </ul>
            </div>

            <div>
              <p className="case-eyebrow">PROJECT APPROACH</p>

              <p>
                Fuel&Go brings together mobile interfaces,
                backend services, real-time data, and external
                integrations to support fuel ordering,
                scheduling, notifications, and vehicle services.
              </p>

              <Link
                href="/projects/fuel-go"
                className="project-detail-link"
              >
                Explore Fuel&Go Case Study →
              </Link>
            </div>
          </div>
        </section>

        <section className="case-footer">
          <p className="case-eyebrow">LET'S BUILD SOMETHING</p>

          <h2>
            Have a project
            <br />
            in mind?
          </h2>

          <a
            href="mailto:elie.siklawi12@gmail.com"
            className="project-detail-link"
          >
            Get in touch →
          </a>
        </section>
      </div>
    </main>
  );
}
