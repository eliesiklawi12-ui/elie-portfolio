
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Custom Shopify Sections",
    description:
      "Custom-designed Shopify sections built to match each brand's visual identity and storefront requirements.",
  },
  {
    number: "02",
    title: "Storefront Development",
    description:
      "Responsive e-commerce storefronts with carefully structured layouts, navigation, and product presentation.",
  },
  {
    number: "03",
    title: "Product & Collection Pages",
    description:
      "Organized product pages and collection layouts designed to make browsing and shopping easier.",
  },
  {
    number: "04",
    title: "Theme Customization",
    description:
      "Shopify Liquid, CSS, and JavaScript customizations to adapt themes and implement specific design requirements.",
  },
  {
    number: "05",
    title: "E-commerce Features",
    description:
      "Store features such as promotional announcements, product options, delivery information, and cart enhancements.",
  },
  {
    number: "06",
    title: "Website Maintenance",
    description:
      "Store updates, layout improvements, content adjustments, and ongoing technical support.",
  },
];

const technologies = [
  "Shopify",
  "Shopify Liquid",
  "HTML",
  "CSS",
  "JavaScript",
  "WordPress",
];

const projectTypes = [
  {
    number: "01",
    title: "Fashion & Clothing",
    description:
      "Editorial storefronts, collection layouts, product pages, and brand-focused visual experiences.",
  },
  {
    number: "02",
    title: "Beauty & Cosmetics",
    description:
      "Product-focused layouts, category organization, and elegant storefront experiences for beauty brands.",
  },
  {
    number: "03",
    title: "Lifestyle & Retail",
    description:
      "Responsive e-commerce websites tailored to different products, audiences, and business needs.",
  },
];

const ecommerceProjects = [
  {
    number: "01",
    name: "The Bad Brand",
    url: "https://thebadbrand.co",
  },
  {
    number: "02",
    name: "Phantom Skins",
    url: "https://www.phantomskins.com.co",
  },
  {
    number: "03",
    name: "iGoteck",
    url: "https://igoteck.com",
  },
  {
    number: "04",
    name: "Neo Fashion",
    url: "https://www.neofashionb.com",
  },
  {
    number: "05",
    name: "Soreva",
    url: "https://www.sorevalb.com",
  },
  {
    number: "06",
    name: "Beauty Atelier",
    url: "https://beautyatelierlb.com",
  },
  {
    number: "07",
    name: "La Bella Mafia",
    url: "https://www.labellamafialb.com",
  },
  {
    number: "08",
    name: "Shopify Store",
    url: "https://u0kcxy-0u.myshopify.com",
  },
];

export default function EcommercePage() {
  return (
    <main className="case-study">
      <div className="case-study-container">
        <Link href="/#projects" className="case-back">
          ← Back to Projects
        </Link>

        <header className="case-hero">
          <p className="case-eyebrow">
            E-COMMERCE · WEB DEVELOPMENT
          </p>

          <h1>
            E-commerce
            <br />
            <span>Solutions.</span>
          </h1>

          <p className="case-intro">
            Creating modern e-commerce experiences that combine
            brand identity, thoughtful design, and functional
            storefront development. From Shopify theme customization
            to custom sections, I help businesses build and improve
            their online stores.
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
            <h2>More than an online store.</h2>
          </div>

          <div className="case-overview-grid">
            <div>
              <h3>The Approach</h3>
              <p>
                Every e-commerce project begins with understanding
                the brand, its products, and the experience it wants
                to deliver. The goal is to create a storefront that
                feels consistent, easy to navigate, and ready for
                customers to use.
              </p>
            </div>

            <div>
              <h3>My Work</h3>
              <p>
                My e-commerce work includes Shopify store development,
                theme customization, custom Liquid sections, responsive
                styling, product and collection layouts, and
                improvements to existing storefronts.
              </p>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">02 / WHAT I DO</p>
            <h2>From design to functionality.</h2>
            <p className="case-section-description">
              E-commerce development services focused on creating
              useful, polished, and brand-consistent online stores.
            </p>
          </div>

          <div className="case-features">
            {services.map((service) => (
              <article key={service.number}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">03 / INDUSTRIES</p>
            <h2>Different brands. Different experiences.</h2>
          </div>

          <div className="case-features">
            {projectTypes.map((project) => (
              <article key={project.number}>
                <span>{project.number}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section case-tech-section">
          <p className="case-eyebrow">04 / TECHNOLOGY</p>
          <h2>The tools behind the storefront.</h2>

          <div className="case-tech-list">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">05 / THE OBJECTIVE</p>
            <h2>Built for the brand and the customer.</h2>
          </div>

          <div className="case-overview-grid">
            <div>
              <h3>Brand Experience</h3>
              <p>
                Create a consistent visual identity across the
                homepage, product pages, collections, and supporting
                sections.
              </p>
            </div>

            <div>
              <h3>Shopping Experience</h3>
              <p>
                Keep the storefront responsive, organized, and
                straightforward so customers can discover products
                and navigate the store comfortably.
              </p>
            </div>
          </div>
        </section>

        <section className="case-section ecommerce-projects-section">
          <div className="case-section-heading">
            <p className="case-eyebrow">06 / SELECTED PROJECTS</p>
            <h2>A selection of e-commerce work.</h2>
            <p className="case-section-description">
              A selection of online stores from a broader collection
              of e-commerce projects developed and customized for
              different brands and businesses.
            </p>
          </div>

          <div className="ecommerce-links">
            {ecommerceProjects.map((project) => (
              <a
                key={project.number}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{project.number}</span>
                <h3>{project.name}</h3>
                <span className="ecommerce-link-arrow">↗</span>
              </a>
            ))}
          </div>

          <p className="ecommerce-more-note">
            These are just a few selected examples. Many more
            websites and e-commerce projects are part of my
            experience across different brands, industries,
            and business requirements.
          </p>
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
