"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { portfolio } from "@/data/portfolio";

const tabs = ["About", "Resume", "Portfolio", "Blog", "Contact"] as const;

type Tab = (typeof tabs)[number];

const fade = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -18 }
};

function Sidebar() {
  return (
    <aside className="sidebar-card">
      <div className="avatar-frame">
        <div className="avatar-face">🧑‍💻</div>
      </div>

      <div className="sidebar-name">
        <h1>{portfolio.name}</h1>
        <span>{portfolio.title}</span>
      </div>

      <div className="sidebar-meta">
        <div className="meta-item">
          <span className="meta-icon">✉</span>
          <div>
            <small>Email</small>
            <strong>{portfolio.email}</strong>
          </div>
        </div>
        <div className="meta-item">
          <span className="meta-icon">☎</span>
          <div>
            <small>Phone</small>
            <strong>{portfolio.phone}</strong>
          </div>
        </div>
        <div className="meta-item">
          <span className="meta-icon">🎂</span>
          <div>
            <small>Birthday</small>
            <strong>{portfolio.birthday}</strong>
          </div>
        </div>
        <div className="meta-item">
          <span className="meta-icon">📍</span>
          <div>
            <small>Location</small>
            <strong>{portfolio.location}</strong>
          </div>
        </div>
      </div>

      <div className="sidebar-socials">
        <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          in
        </a>
        <a href={`mailto:${portfolio.email}`} aria-label="Email">
          @
        </a>
        <a href={`tel:${portfolio.phone.replace(/\s+/g, "")}`} aria-label="Call">
          ☎
        </a>
      </div>
    </aside>
  );
}

function AboutView() {
  return (
    <div className="content-stack">
      <section className="content-section">
        <div className="section-mark" />
        <h2>About Me</h2>
        <p>{portfolio.about}</p>
        <p>{portfolio.summary}</p>
      </section>

      <section className="content-section">
        <h3>What I&apos;m Doing</h3>
        <div className="service-grid">
          {portfolio.services.map((service) => (
            <article key={service.title} className="service-card">
              <div className="service-icon">✦</div>
              <div>
                <strong>{service.title}</strong>
                <p>{service.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h3>Testimonials</h3>
        <div className="testimonial-row">
          {portfolio.achievements.slice(0, 2).map((achievement) => (
            <article key={achievement} className="testimonial-card">
              <p>{achievement}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ResumeView() {
  return (
    <div className="content-stack">
      <section className="content-section">
        <div className="section-mark" />
        <h2>Resume</h2>
      </section>

      <section className="content-section">
        <h3>Education</h3>
        <div className="timeline-list">
          {portfolio.education.map((item) => (
            <article key={item.degree} className="timeline-entry">
              <span className="timeline-dot" />
              <div>
                <strong>{item.degree}</strong>
                <span>{item.duration}</span>
                <p>
                  {item.school}
                  <br />
                  {item.score}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h3>Experience</h3>
        <div className="timeline-list">
          {portfolio.experiences.map((item) => (
            <article key={item.project} className="timeline-entry">
              <span className="timeline-dot" />
              <div>
                <strong>{item.role}</strong>
                <span>{item.duration}</span>
                <p>
                  {item.company}
                  <br />
                  {item.project}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function PortfolioView() {
  return (
    <div className="content-stack">
      <section className="content-section">
        <div className="section-mark" />
        <h2>Portfolio</h2>
        <div className="portfolio-filters">
          <span className="active">All</span>
          <span>Web Design</span>
          <span>Applications</span>
          <span>Web Development</span>
        </div>
      </section>

      <section className="project-grid">
        {portfolio.projects.map((project, index) => (
          <article key={project.name} className="project-card">
            <div className={`project-thumb thumb-${(index % 4) + 1}`} />
            <strong>{project.name}</strong>
            <span>{project.category}</span>
          </article>
        ))}
      </section>
    </div>
  );
}

function BlogView() {
  return (
    <div className="content-stack">
      <section className="content-section">
        <div className="section-mark" />
        <h2>Blog</h2>
      </section>

      <section className="blog-grid">
        {portfolio.blogs.map((blog) => (
          <article key={blog.title} className="blog-card">
            <div className={`blog-thumb ${blog.accent}`} />
            <span>{blog.meta}</span>
            <strong>{blog.title}</strong>
            <p>{blog.excerpt}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function ContactView() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Unable to send message right now.");
      }

      setFormData({
        name: "",
        email: "",
        message: ""
      });
      setStatus({
        type: "success",
        message: "Message sent successfully. Ankit will receive it by email."
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong while sending your message."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="content-stack">
      <section className="content-section">
        <div className="section-mark" />
        <h2>Contact</h2>
      </section>

      <section className="map-card">
        <div className="map-overlay">
          <div>Indore, Madhya Pradesh</div>
          <div>Software development and frontend engineering</div>
        </div>
      </section>

      <section className="content-section">
        <h3>Contact Form</h3>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-row">
            <input
              type="text"
              placeholder="Full name"
              value={formData.name}
              onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
              required
            />
            <input
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
              required
            />
          </div>
          <textarea
            placeholder="Your message"
            rows={5}
            value={formData.message}
            onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
            required
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
          {status.type !== "idle" ? (
            <p className={status.type === "success" ? "form-status success" : "form-status error"}>{status.message}</p>
          ) : null}
        </form>
      </section>
    </div>
  );
}

function MainContent({ activeTab, setActiveTab }: { activeTab: Tab; setActiveTab: (tab: Tab) => void }) {
  return (
    <section className="main-panel">
      <div className="top-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={tab === activeTab ? "tab-button active" : "tab-button"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="panel-body"
          variants={fade}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          {activeTab === "About" && <AboutView />}
          {activeTab === "Resume" && <ResumeView />}
          {activeTab === "Portfolio" && <PortfolioView />}
          {activeTab === "Blog" && <BlogView />}
          {activeTab === "Contact" && <ContactView />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export function PortfolioShell() {
  const [activeTab, setActiveTab] = useState<Tab>("About");

  return (
    <main className="desktop-shell">
      <div className="portfolio-app">
        <Sidebar />
        <MainContent activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </main>
  );
}
