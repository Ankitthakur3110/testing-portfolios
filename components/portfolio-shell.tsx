"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 }
};

const partners = ["Infosys", "BOFA", "Blazeclan", "Xperimentor", "AWS", "React", "Next.js", "TypeScript"];

function SectionTitle({
  eyebrow,
  title,
  copy
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </motion.div>
  );
}

export function PortfolioShell() {
  return (
    <main className="page-shell">
      <div className="page-glow page-glow-one" />
      <div className="page-glow page-glow-two" />

      <header className="site-header">
        <div className="nav-shell">
          <a href="#top" className="brand-mark">
            <span className="brand-dot" />
            <div>
              <strong>{portfolio.name}</strong>
              <p>{portfolio.subtitle}</p>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#services">Focus</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href={`mailto:${portfolio.email}`} className="nav-cta">
            Let&apos;s Talk
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="pill">Senior Software Developer • Frontend-Focused Full Stack Engineer</div>
          <h1>
            Engineering polished products
            <span>for teams that care about scale, speed, and product quality.</span>
          </h1>
          <p className="hero-summary">{portfolio.summary}</p>

          <div className="cta-row">
            <a href={`mailto:${portfolio.email}`} className="primary-cta">
              Book a conversation
            </a>
            <a href={portfolio.linkedin} className="secondary-cta" target="_blank" rel="noreferrer">
              Explore LinkedIn
            </a>
          </div>

          <div className="hero-metrics">
            {portfolio.metrics.map((metric) => (
              <div key={metric.label} className="hero-metric">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
        >
          <div className="showcase-frame">
            <div className="showcase-toolbar">
              <span />
              <span />
              <span />
            </div>
            <div className="showcase-content">
              <div className="showcase-copy">
                <p>Based in {portfolio.location}</p>
                <h3>Leading frontend systems for enterprise products.</h3>
                <strong>React • Next.js • TypeScript • AWS • Node.js</strong>
              </div>
              <div className="showcase-stage">
                <div className="avatar-orb" />
                <div className="stage-card stage-card-top">
                  <span>Performance wins</span>
                  <strong>30-40% faster UX</strong>
                </div>
                <div className="stage-card stage-card-bottom">
                  <span>Leadership</span>
                  <strong>Team of 8 frontend engineers</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-note floating-note-left">
            <span>Current focus</span>
            <strong>BOFA order management platform</strong>
          </div>
          <div className="floating-note floating-note-right">
            <span>Recognized for delivery</span>
            <strong>5+ Spot Awards at Infosys</strong>
          </div>
        </motion.div>
      </section>

      <section className="partner-band">
        <div className="partner-shell">
          <p>Worked across platforms and teams powered by</p>
          <div className="partner-row">
            {partners.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section editorial-grid" id="about">
        <motion.article
          className="panel intro-panel"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <span className="mini-label">About Me</span>
          <h2>Frontend architecture, product thinking, and dependable execution.</h2>
          <p>
            Over 6+ years, I&apos;ve worked across trading, cloud management, and education platforms, building web
            experiences that stay elegant under complexity. My sweet spot is translating difficult product workflows
            into clear interfaces and scalable frontend systems.
          </p>
          <div className="cta-row">
            <a href={`tel:${portfolio.phone.replace(/\s+/g, "")}`} className="primary-cta">
              Call me
            </a>
          </div>
        </motion.article>

        <motion.article
          className="panel story-panel"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <span className="mini-label">Snapshot</span>
          <div className="story-tiles">
            <div className="story-tile story-tile-large" />
            <div className="story-tile" />
            <div className="story-tile">
              <strong>Best at</strong>
              <p>Complex dashboards, modular systems, and performance-focused product delivery.</p>
            </div>
          </div>
        </motion.article>
      </section>

      <section className="section" id="services">
        <SectionTitle
          eyebrow="Core Focus"
          title="What I bring to product teams"
          copy="A combination of hands-on implementation, architecture judgment, and delivery ownership."
        />
        <div className="services-layout">
          {[
            {
              title: "Frontend Architecture",
              body: "Component systems, modular app structure, state patterns, and scalable project foundations."
            },
            {
              title: "Performance Optimization",
              body: "Lazy loading, code splitting, rendering improvements, and practical UX performance wins."
            },
            {
              title: "Full Stack Delivery",
              body: "Node.js APIs, secure backend flows, cloud-native integrations, and end-to-end product features."
            }
          ].map((item, index) => (
            <motion.article
              key={item.title}
              className="panel service-card"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <span className="card-index">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </motion.article>
          ))}

          <motion.article
            className="panel process-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <span className="mini-label">Delivery Process</span>
            <h3>How I typically help a team move faster</h3>
            <div className="process-list">
              <div>
                <strong>01</strong>
                <p>Understand business workflows and pressure points.</p>
              </div>
              <div>
                <strong>02</strong>
                <p>Design maintainable frontend structure and interaction models.</p>
              </div>
              <div>
                <strong>03</strong>
                <p>Ship production features with quality checks and measurable improvements.</p>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      <section className="section" id="projects">
        <SectionTitle
          eyebrow="Featured Work"
          title="Selected platform stories"
          copy="A few examples that show scale, leadership, and measurable impact."
        />
        <div className="project-showcase">
          <motion.article
            className="panel feature-project"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mini-label">Flagship</span>
            <h3>{portfolio.projects[0]?.name}</h3>
            <p>{portfolio.projects[0]?.summary}</p>
            <strong>{portfolio.projects[0]?.impact}</strong>
            <div className="chip-row">
              {portfolio.projects[0]?.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.article>

          <div className="project-stack">
            {portfolio.projects.slice(1).map((project, index) => (
              <motion.article
                key={project.name}
                className="panel compact-project"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <span className="card-index">0{index + 2}</span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <strong>{project.impact}</strong>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section split-section" id="experience">
        <div>
          <SectionTitle
            eyebrow="Experience"
            title="Professional experience"
            copy="Roles across enterprise consulting, cloud applications, and product engineering."
          />
          <div className="timeline">
            {portfolio.experiences.map((experience, index) => (
              <motion.article
                key={`${experience.company}-${experience.project}`}
                className="timeline-item panel"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
              >
                <p className="timeline-date">{experience.duration}</p>
                <h3>{experience.project}</h3>
                <strong>
                  {experience.role} • {experience.company}
                </strong>
                <span className="timeline-location">{experience.location}</span>
                <ul>
                  {experience.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.aside
          className="aside-stack"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
        >
          <article className="panel aside-card" id="skills">
            <span className="mini-label">Skills</span>
            <h3>Tooling across the stack</h3>
            {portfolio.skillGroups.slice(0, 3).map((group) => (
              <div key={group.title} className="skill-block">
                <strong>{group.title}</strong>
                <p>{group.items.join(" • ")}</p>
              </div>
            ))}
          </article>

          <article className="panel aside-card">
            <span className="mini-label">Recognition</span>
            <h3>Trusted to lead and deliver</h3>
            <ul className="clean-list">
              {portfolio.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </article>

          <article className="panel aside-card">
            <span className="mini-label">Education</span>
            <h3>{portfolio.education.degree}</h3>
            <p>
              {portfolio.education.school}
              <br />
              {portfolio.education.duration}
              <br />
              {portfolio.education.score}
            </p>
          </article>
        </motion.aside>
      </section>

      <section className="section" id="contact">
        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div>
            <span className="mini-label">Contact</span>
            <h2>Open to building ambitious products with strong teams.</h2>
            <p>
              If you&apos;re hiring for senior frontend, full stack, or technical leadership roles, I&apos;d be glad to
              connect.
            </p>
          </div>

          <div className="contact-links">
            <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
            <a href={`tel:${portfolio.phone.replace(/\s+/g, "")}`}>{portfolio.phone}</a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/ankit-thakur-4b4bb2160
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="site-footer">
        <div className="footer-shell">
          <div className="footer-brand">
            <span className="mini-label">Let&apos;s Build</span>
            <strong>{portfolio.name}</strong>
            <p>
              Senior frontend-focused full stack engineer building scalable, high-performance products with thoughtful
              UX and strong engineering foundations.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <span>Navigation</span>
              <a href="#about">About</a>
              <a href="#services">Focus</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-column">
              <span>Capabilities</span>
              <a href="#experience">Frontend Architecture</a>
              <a href="#projects">Performance Optimization</a>
              <a href="#skills">Full Stack Delivery</a>
              <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="footer-meta">
            <span className="footer-meta-title">Get in touch</span>
            <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
            <a href={`tel:${portfolio.phone.replace(/\s+/g, "")}`}>{portfolio.phone}</a>
            <span>{portfolio.location}</span>
            <a href={`mailto:${portfolio.email}`} className="footer-cta">
              Start a conversation
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Crafted around Ankit Thakur&apos;s portfolio and resume.</span>
          <span>React, Next.js, TypeScript, Framer Motion</span>
        </div>
      </footer>
    </main>
  );
}
