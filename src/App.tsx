
import {
  ArrowDown,
  ArrowRight,
  // Github,
  // Linkedin,
  Mail,
  BrainCircuit,
  Layers3,
  ShieldCheck,
  Terminal,
  Workflow,
  Database,
  Code2,
  ExternalLink,
} from "lucide-react";
import "./App.css";

const projects = [
  {
    number: "01",
    category: "AI PLATFORM · EVALUATION & GOVERNANCE",
    title: "Enterprise AI Reliability & Deployment Platform",
    description:
      "A centralized platform for evaluating AI applications, comparing model configurations, tracking quality and operational metrics, and supporting governed release decisions.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "SQLAlchemy", "SQLite"],
    highlights: [
      "Model and prompt experimentation",
      "Quality, latency, token and cost tracking",
      "Release governance and human approval",
      "Audit records and operational observability",
    ],
    github:
      "https://github.com/HarshitaDixit2001/enterprise-ai-deployment-platform",
    icon: Layers3,
  },
  {
    number: "02",
    category: "GENERATIVE AI · RAG · KNOWLEDGE ASSISTANT",
    title: "AI Accounting Copilot",
    description:
      "A retrieval-augmented accounting assistant that answers questions using domain knowledge, validates supporting evidence, and handles financial transaction workflows.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Ollama", "SQLite"],
    highlights: [
      "Accounting knowledge retrieval",
      "Embeddings and semantic search",
      "Evidence grounding and safe abstention",
      "Transaction classification and journal validation",
    ],
    github: "https://github.com/HarshitaDixit2001/ai-accounting-copilot",
    icon: BrainCircuit,
  },
  {
    number: "03",
    category: "AGENTIC AI · RAG · DEVELOPER TOOLS",
    title: "AI Production Debugging Copilot",
    description:
      "An AI-powered debugging assistant that orchestrates tools to retrieve and analyze logs, technical documentation, historical incidents, and code.",
    technologies: ["Python", "FastAPI", "Ollama", "RAG", "Sentence Transformers"],
    highlights: [
      "Custom agent tool orchestration",
      "Retrieval-based troubleshooting",
      "Source citations and provenance",
      "Safe abstention and structured logging",
    ],
    github:
      "https://github.com/HarshitaDixit2001/ai-production-debugging-copilot",
    icon: Terminal,
  },
];

const focusAreas = [
  {
    icon: BrainCircuit,
    title: "Generative AI",
    description: "LLMs, prompt engineering, embeddings and semantic search.",
  },
  {
    icon: Workflow,
    title: "Agentic Systems",
    description: "Task-specific agents, tool integration and orchestration.",
  },
  {
    icon: Database,
    title: "RAG & Knowledge Systems",
    description: "Retrieval pipelines, evidence grounding and safe abstention.",
  },
  {
    icon: ShieldCheck,
    title: "AI Reliability",
    description: "Evaluation, failure analysis, governance and observability.",
  },
];

const skills = [
  "Python",
  "FastAPI",
  "LLMs",
  "RAG",
  "Prompt Engineering",
  "Embeddings",
  "Semantic Search",
  "AI Agents",
  "Tool Orchestration",
  "React",
  "TypeScript",
  "SQL",
  "REST APIs",
  "Ollama",
  "Git",
  "pytest",
];

function App() {
  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-mark">HD</span>
          <span>Harshita Dixit</span>
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#focus">Expertise</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
        </nav>

        <a className="nav-contact" href="mailto:harshitadixit.aiml@gmail.com">
          Let's connect <ArrowUpRight />
        </a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            APPLIED AI ENGINEERING
          </div>

          <p className="eyebrow">HELLO, I'M HARSHITA DIXIT</p>

          <h1>
            Building AI systems
            <br />
            that are <span>useful, reliable</span>
            <br />
            and ready for real work.
          </h1>

          <p className="hero-description">
            Applied AI Engineer with a software engineering background,
            building LLM-powered applications, RAG systems, AI agents and
            evaluation workflows.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowRight size={17} />
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/HarshitaDixit2001"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} /> GitHub
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/HarshitaDixit2001"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>
            <a
              href="https://www.linkedin.com/in/harshita-dixit-82980b31b/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <ExternalLink />
            </a>
            <a href="mailto:harshitadixit.aiml@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="code-card">
            <div className="code-card-header">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>applied_ai.py</span>
              <Terminal size={15} />
            </div>
            <div className="code-content">
              <p><span className="code-purple">class</span> <span className="code-blue">AppliedAIEngineer</span>:</p>
              <p className="indent"><span className="code-purple">def</span> build(self):</p>
              <p className="indent2">return {"{"}</p>
              <p className="indent3"><span className="code-green">"intelligence"</span>: "useful",</p>
              <p className="indent3"><span className="code-green">"reliability"</span>: "measurable",</p>
              <p className="indent3"><span className="code-green">"impact"</span>: "meaningful"</p>
              <p className="indent2">{"}"}</p>
            </div>
            <div className="code-card-footer">
              <span>
                <span className="status-dot" />
                Building and learning
              </span>
              <span className="code-card-tags">
                Python <span>·</span> AI <span>·</span> Engineering
              </span>
            </div>
          </div>

          <div className="floating-chip chip-one">
            <BrainCircuit size={16} /> Generative AI
          </div>
          <div className="floating-chip chip-two">
            <ShieldCheck size={16} /> AI Reliability
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="about-section section-shell" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT</p>
          <h2>Engineering foundation.<br /><span>Applied AI focus.</span></h2>
        </div>
        <div className="about-copy">
          <p>
            I'm an Applied AI Engineer with 1.5+ years of software development
            experience and an MCA specialization in Artificial Intelligence
            & Machine Learning.
          </p>
          <p>
            I enjoy turning AI capabilities into practical applications.
            My work explores LLM-powered assistants, retrieval systems,
            agentic tool workflows, and evaluation mechanisms that make
            AI applications more dependable.
          </p>
          <p>
            My software engineering experience spans Python, APIs, databases,
            full-stack development and application debugging.
          </p>
        </div>
      </section>

      <section className="focus-section section-shell" id="focus">
        <div className="section-heading">
          <p className="eyebrow">02 / EXPERTISE</p>
          <h2>What I <span>work on</span></h2>
        </div>
        <div className="focus-grid">
          {focusAreas.map((item) => {
            const Icon = item.icon;
            return (
              <article className="focus-card" key={item.title}>
                <div className="focus-icon"><Icon size={21} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="projects-section section-shell" id="projects">
        <div className="section-heading project-heading">
          <div>
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>Projects built with <span>purpose.</span></h2>
          </div>
          <a
            className="text-link"
            href="https://github.com/HarshitaDixit2001"
            target="_blank"
            rel="noreferrer"
          >
            View all repositories <ArrowUpRight />
          </a>
        </div>

        <div className="project-list">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-category">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-highlights">
                    {project.highlights.map((highlight) => (
                      <span key={highlight}>
                        <span className="mini-dot" /> {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Code2 size={16} /> View source code <ExternalLink size={14} />
                  </a>
                </div>
                <div className="project-symbol"><Icon size={38} /></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="skills-section section-shell" id="skills">
        <div className="section-heading">
          <p className="eyebrow">04 / TOOLKIT</p>
          <h2>Technologies I <span>use.</span></h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <span className="skill-tag" key={skill}>
              <Code2 size={14} /> {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <p className="eyebrow">05 / CONTACT</p>
        <h2>Have an interesting<br /><span>AI problem to solve?</span></h2>
        <p>I'm interested in building useful, reliable AI applications.</p>
        <a className="button button-primary" href="mailto:YOUR_EMAIL@example.com">
          Get in touch <ArrowRight size={17} />
        </a>
      </section>

      <footer className="footer section-shell">
        <a className="brand" href="#home">
          <span className="brand-mark">H</span>
          <span>Harshita Dixit</span>
        </a>
        <p>Designed and built with React & TypeScript.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

function ArrowUpRight() {
  return <ExternalLink size={15} />;
}

export default App;
