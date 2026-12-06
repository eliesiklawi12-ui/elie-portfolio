
import Link from "next/link";

export default function BusinessAutomationPage() {
  return (
    <main className="case-study">
      <div className="case-study-container">
        <Link href="/" className="case-back">
          ← Back to Home
        </Link>

        <section className="case-hero">
          <p className="case-eyebrow">BUSINESS AUTOMATION</p>

          <h1>
            Less manual work.
            <br />
            More connected
            <br />
            <span>business processes.</span>
          </h1>

          <p className="case-intro">
            Designing automated workflows that connect business
            platforms, streamline repetitive tasks, and help
            businesses operate more efficiently.
          </p>

          <div className="case-tags">
            <span>Workflow Automation</span>
            <span>API Integration</span>
            <span>AI Solutions</span>
            <span>Business Systems</span>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">01 — OVERVIEW</p>

          <h2 className="case-section-heading">
            Connecting tools. Simplifying workflows.
          </h2>

          <div className="case-overview-grid">
            <div>
              <p>
                Business automation helps organizations reduce
                repetitive manual tasks by connecting the tools
                and systems they already use.
              </p>

              <p>
                My work involves designing workflows that move
                information between platforms, trigger actions
                based on defined conditions, and support more
                consistent business processes.
              </p>
            </div>

            <div>
              <p className="case-eyebrow">CORE AREAS</p>

              <ul className="case-features">
                <li>Workflow design and automation</li>
                <li>Connecting business applications</li>
                <li>API and webhook integrations</li>
                <li>Data collection and processing</li>
                <li>Social media workflow automation</li>
                <li>AI-assisted business processes</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">02 — AUTOMATION CAPABILITIES</p>

          <h2 className="case-section-heading">
            Turning repetitive tasks into workflows.
          </h2>

          <div className="case-features">
            <article>
              <h3>Workflow Automation</h3>
              <p>
                Building sequences of connected actions that
                help reduce manual steps and organize recurring
                business processes.
              </p>
            </article>

            <article>
              <h3>Platform Integration</h3>
              <p>
                Connecting business applications through
                integrations, APIs, and webhooks so information
                can move between systems.
              </p>
            </article>

            <article>
              <h3>Data Processing</h3>
              <p>
                Collecting, transforming, and organizing data
                from different sources as part of automated
                workflows.
              </p>
            </article>

            <article>
              <h3>AI Integration</h3>
              <p>
                Using AI services within workflows to support
                selected tasks such as content processing,
                information handling, and business operations.
              </p>
            </article>
          </div>
        </section>

        <section className="case-section case-tech-section">
          <p className="case-eyebrow">03 — TECHNOLOGY</p>

          <h2 className="case-section-heading">
            Tools that connect the process.
          </h2>

          <div className="case-tech-list">
            <span>n8n</span>
            <span>Make</span>
            <span>Manychat</span>
            <span>Apify</span>
            <span>PhantomBuster</span>
            <span>Zapier</span>
            <span>JavaScript</span>
            <span>REST APIs</span>
            <span>Webhooks</span>
            <span>OpenAI APIs</span>
            <span>Google Sheets</span>
            <span>Business Platforms</span>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">04 — SELECTED EXPERIENCE</p>

          <h2 className="case-section-heading">
            OurEasyGame
          </h2>

          <p className="case-intro">
            Automation and web development work supporting
            an online tutoring business.
          </p>

          <div className="case-overview-grid">
            <div>
              <p className="case-eyebrow">WORKFLOW AREAS</p>

              <ul className="case-features">
                <li>Social media workflow automation</li>
                <li>Connecting business tools and platforms</li>
                <li>Workflow setup using automation services</li>
                <li>Supporting operational processes</li>
              </ul>
            </div>

            <div>
              <p className="case-eyebrow">PLATFORMS & TOOLS</p>

              <p>
                Worked with automation and social media tools
                including Make, Manychat, PhantomBuster,
                and Apify to support connected workflows.
              </p>

              <p className="project-stack">
                Instagram · Facebook · TikTok
              </p>
            </div>
          </div>
        </section>

        <section className="case-section">
          <p className="case-eyebrow">05 — THE VALUE</p>

          <h2 className="case-section-heading">
            Automation with a purpose.
          </h2>

          <div className="case-features">
            <article>
              <h3>Reduce Repetition</h3>
              <p>
                Automate recurring steps so teams can spend
                less time on repetitive manual tasks.
              </p>
            </article>

            <article>
              <h3>Connect Systems</h3>
              <p>
                Create workflows that help different tools
                work together instead of operating separately.
              </p>
            </article>

            <article>
              <h3>Improve Consistency</h3>
              <p>
                Use defined workflow steps to make recurring
                processes more organized and predictable.
              </p>
            </article>

            <article>
              <h3>Support Growth</h3>
              <p>
                Build adaptable workflows that can support
                changing business needs and operations.
              </p>
            </article>
          </div>
        </section>

        <section className="case-footer">
          <p className="case-eyebrow">LET'S BUILD SOMETHING</p>

          <h2>
            Have a process
            <br />
            to automate?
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
