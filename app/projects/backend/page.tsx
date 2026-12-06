
import Link from "next/link";

export default function BackendDevelopmentPage() {
  return (
    <main className="case-study">
      <div className="case-study-container">
        <Link href="/" className="case-back">
          ← Back to Home
        </Link>

        <section className="case-hero">
          <p className="case-eyebrow">BACKEND DEVELOPMENT</p>

          <h1>
            Building the
            <br />
            logic behind
            <br />
            digital experiences.
          </h1>

          <p className="case-intro">
            Developing reliable backend systems, APIs, database
            integrations, and server-side functionality that power
            modern web and mobile applications.
          </p>

          <div className="case-tags">
            <span>Node.js</span>
            <span>Express.js</span>
            <span>REST APIs</span>
            <span>Database Design</span>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">01 — OVERVIEW</p>

          <h2 className="case-section-heading">
            The foundation of every application.
          </h2>

          <div className="case-overview-grid">
            <div>
              <p>
                Backend development focuses on the systems users do
                not directly see, but depend on every time they use
                an application.
              </p>

              <p>
                My work includes building server-side logic,
                developing APIs, connecting databases, handling
                application data, and integrating external services.
              </p>
            </div>

            <div>
              <p className="case-eyebrow">CORE AREAS</p>

              <ul className="case-features">
                <li>Server-side application development</li>
                <li>REST API development and integration</li>
                <li>Database design and data management</li>
                <li>Authentication and authorization</li>
                <li>Third-party service integration</li>
                <li>Application logic and validation</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">02 — CAPABILITIES</p>

          <h2 className="case-section-heading">
            From application logic to data.
          </h2>

          <div className="case-features">
            <article>
              <h3>API Development</h3>
              <p>
                Creating structured API endpoints that allow
                frontend applications and external services to
                communicate with backend systems.
              </p>
            </article>

            <article>
              <h3>Database Management</h3>
              <p>
                Designing data structures, managing records,
                writing queries, and connecting applications to
                reliable database systems.
              </p>
            </article>

            <article>
              <h3>Authentication & Security</h3>
              <p>
                Implementing authentication workflows, access
                control, token-based authorization, and secure
                handling of application data.
              </p>
            </article>

            <article>
              <h3>Integrations</h3>
              <p>
                Connecting applications with external APIs,
                messaging services, maps, payment-related
                integrations, and other business platforms.
              </p>
            </article>
          </div>
        </section>

        <section className="case-section case-tech-section">
          <p className="case-eyebrow">03 — TECHNOLOGY</p>

          <h2 className="case-section-heading">
            Tools behind the systems.
          </h2>

          <div className="case-tech-list">
            <span>Node.js</span>
            <span>Express.js</span>
            <span>JavaScript</span>
            <span>TypeScript</span>
            <span>PostgreSQL</span>
            <span>MongoDB</span>
            <span>Firebase</span>
            <span>REST APIs</span>
            <span>JWT</span>
            <span>Firebase Cloud Messaging</span>
            <span>Google Maps API</span>
            <span>OpenAI API</span>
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
              <p className="case-eyebrow">BACKEND IMPLEMENTATION</p>

              <ul className="case-features">
                <li>Node.js and Express backend</li>
                <li>Firebase Realtime Database integration</li>
                <li>Firebase Cloud Messaging notifications</li>
                <li>Google Maps services integration</li>
                <li>Fuel prediction data integration</li>
                <li>Booking and order-related functionality</li>
              </ul>
            </div>

            <div>
              <p className="case-eyebrow">PROJECT FOCUS</p>

              <p>
                Connecting mobile application features with
                backend services to support fuel requests,
                booking workflows, notifications, and vehicle
                service functionality.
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
