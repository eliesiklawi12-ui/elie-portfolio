
import Image from "next/image";
import Link from "next/link";

const gallery = [
  {
    src: "/Projects/FuelGo/fuelgo-architecture.webp",
    title: "System Architecture",
    description:
      "The system architecture connecting the mobile application, backend services, database, and supporting integrations.",
    wide: true,
  },
  {
    src: "/Projects/FuelGo/fuelgo-login.webp",
    title: "Authentication",
    description:
      "The login interface designed to provide users with a simple and accessible entry point.",
  },
  {
    src: "/Projects/FuelGo/fuelgo-request.webp",
    title: "Fuel Request",
    description:
      "The fuel request experience allows customers to submit a fuel delivery order through the application.",
  },
  {
    src: "/Projects/FuelGo/fuelgo-quick-actions.webp",
    title: "Quick Actions",
    description:
      "A convenient dashboard with quick access to the application's main services.",
  },
  {
    src: "/Projects/FuelGo/fuelgo-tracking.webp",
    title: "Delivery Tracking",
    description:
      "A tracking interface designed to help customers follow the progress of their fuel delivery.",
  },
  {
    src: "/Projects/FuelGo/fuelgo-ai-prediction.webp",
    title: "AI Fuel Prediction",
    description:
      "An intelligent fuel prediction feature designed to help users understand and anticipate fuel needs.",
  },
  {
    src: "/Projects/FuelGo/fuelgo-admin.webp",
    title: "Admin Dashboard",
    description:
      "An administrative interface for managing and monitoring fuel delivery operations.",
  },
];

const technologies = [
  "React Native",
  "Node.js",
  "Express.js",
  "Firebase",
  "Firebase Cloud Messaging",
  "Google Maps",
];

export default function FuelGoPage() {
  return (
    <main className="case-study">
      <div className="case-study-container">
        <Link href="/#projects" className="case-back">
          ← Back to Projects
        </Link>

        <header className="case-hero">
          <p className="case-eyebrow">
            SENIOR PROJECT · MOBILE APPLICATION
          </p>

          <h1>
            Fuel<span>&</span>Go
          </h1>

          <p className="case-intro">
            An AI-powered fuel delivery and smart vehicle services
            application that connects customers, drivers, and
            administrators through a digital platform.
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
            <h2>Fuel delivery, reimagined.</h2>
          </div>

          <div className="case-overview-grid">
            <div>
              <h3>The Project</h3>
              <p>
                Fuel&Go is a mobile application designed to simplify
                fuel delivery and vehicle-related services. Users can
                request fuel, schedule deliveries, and track their
                orders through a convenient mobile experience.
              </p>
            </div>

            <div>
              <h3>My Focus</h3>
              <p>
                The project combines mobile development, backend
                services, real-time data, mapping, notifications,
                and AI-powered fuel prediction in one integrated
                application.
              </p>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">02 / FEATURES</p>
            <h2>Built around the user.</h2>
          </div>

          <div className="case-features">
            <article>
              <span>01</span>
              <h3>Fuel Ordering</h3>
              <p>Request fuel through a straightforward mobile interface.</p>
            </article>

            <article>
              <span>02</span>
              <h3>Delivery Tracking</h3>
              <p>Follow delivery progress with location-based services.</p>
            </article>

            <article>
              <span>03</span>
              <h3>Smart Scheduling</h3>
              <p>Plan fuel deliveries using the booking interface.</p>
            </article>

            <article>
              <span>04</span>
              <h3>AI Fuel Prediction</h3>
              <p>Use fuel prediction to support smarter vehicle planning.</p>
            </article>

            <article>
              <span>05</span>
              <h3>Admin Dashboard</h3>
              <p>Manage and monitor fuel delivery operations.</p>
            </article>

            <article>
              <span>06</span>
              <h3>Driver Interface</h3>
              <p>Support drivers with order and delivery information.</p>
            </article>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">03 / GALLERY</p>
            <h2>Inside Fuel&Go.</h2>
            <p className="case-section-description">
              A closer look at the application, its interfaces,
              and the system behind it.
            </p>
          </div>

          <div className="case-gallery">
            {gallery.map((item, index) => (
              <figure
                key={item.src}
                className={`case-gallery-item ${
                  item.wide ? "case-gallery-wide" : ""
                }`}
              >
                <div className="case-image-frame">
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={1400}
                    height={1000}
                    className="case-image"
                  />
                </div>

                <figcaption>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="case-section case-tech-section">
          <p className="case-eyebrow">04 / TECHNOLOGY</p>
          <h2>Technology behind the experience.</h2>

          <div className="case-tech-list">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <footer className="case-footer">
          <p>MORE PROJECTS</p>
          <Link href="/#projects">
            Explore the portfolio <span>↗</span>
          </Link>
        </footer>
      </div>
    </main>
  );
}
