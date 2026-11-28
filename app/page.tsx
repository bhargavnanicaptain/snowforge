
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Mail,
  Menu,
  Workflow,
  X,
  Terminal,
  Zap,
  Github,
} from "lucide-react";
import { useState } from "react";

const skillGroups = [
  {
    icon: Layers3,
    title: "ServiceNow Platform",
    items: [
      "ITSM fundamentals",
      "Incident Management",
      "Problem Management",
      "Tables & Forms",
      "Platform Configuration",
    ],
  },
  {
    icon: Braces,
    title: "Scripting",
    items: [
      "JavaScript",
      "GlideRecord",
      "Business Rules",
      "Script Includes",
      "Server-side scripting fundamentals",
    ],
  },
  {
    icon: Workflow,
    title: "Automation & Integration",
    items: [
      "Workflow concepts",
      "REST API fundamentals",
      "Copilot Studio",
      "Record retrieval",
      "API troubleshooting",
    ],
  },
  {
    icon: Database,
    title: "Tools & Practices",
    items: [
      "ServiceNow PDI",
      "ITIL fundamentals",
      "Incident lifecycle",
      "Troubleshooting",
      "Git & GitHub",
    ],
  },
];

const projects = [
  {
    n: "01",
    kind: "INTEGRATION EXPLORATION",
    title: "ServiceNow Incident Assistant",
    desc: "Explored a conversational incident assistant using Microsoft Copilot Studio and ServiceNow record retrieval actions.",
    points: [
      "Configured Get Record and List Records actions",
      "Explored incident detail retrieval",
      "Investigated API response and connectivity issues",
    ],
    tag: "Copilot Studio",
    icon: Workflow,
  },
  {
    n: "02",
    kind: "BUSINESS RULE EXERCISE",
    title: "Automated Problem Task Creation",
    desc: "Practiced conditional record creation for Critical-priority Problem records using Business Rule logic and GlideRecord concepts.",
    points: [
      "Explored priority-based conditions",
      "Created General and Root Cause Analysis task logic",
      "Worked with GlideRecord fundamentals",
    ],
    tag: "Business Rules",
    icon: GitBranch,
  },
  {
    n: "03",
    kind: "SCRIPTING FUNDAMENTALS",
    title: "Reusable Server-side Logic",
    desc: "Learned Script Include fundamentals and how reusable server-side JavaScript can organize ServiceNow application logic.",
    points: [
      "Learned Script Include purpose and structure",
      "Explored reusable server-side logic",
      "Connected scripting concepts with platform records",
    ],
    tag: "Script Includes",
    icon: Code2,
  },
  {
    n: "04",
    kind: "PLATFORM CONFIGURATION",
    title: "ITSM Records & Form Configuration",
    desc: "Explored incident records, table and field structures, form elements, annotations, and form layout configuration in a development instance.",
    points: [
      "Explored incident record handling",
      "Worked with form elements and fields",
      "Learned table and record relationships",
    ],
    tag: "ITSM",
    icon: Database,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Home() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <main>
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      <header className="header">
        <a className="brand" href="#home">
          <span className="mark">
            S<span>.</span>
          </span>{" "}
          SNOWFORGE
        </a>

        <button
          className="mobile"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Journey", "Contact"].map((x) => (
            <a
              key={x}
              href={"#" + x.toLowerCase()}
              onClick={close}
            >
              {x}
            </a>
          ))}

          <a className="nav-cta" href="#contact" onClick={close}>
            Let&apos;s connect <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <i /> SERVICENOW DEVELOPER PORTFOLIO
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            Building smarter
            <br />
            <span className="gradient">ServiceNow</span> solutions.
          </motion.h1>

          <motion.p
            className="lede"
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            I&apos;m <b>Thirumala Bharga Vallamkonda</b> — focused on
            ITSM processes, platform customization, JavaScript
            scripting, and practical workflow automation.
          </motion.p>

          <motion.div
            className="actions"
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <a className="btn primary" href="#projects">
              Explore projects <ArrowUpRight size={16} />
            </a>

            <a className="btn ghost" href="#contact">
              Get in touch <ArrowRight size={16} />
            </a>
          </motion.div>

          <div className="stats">
            <div>
              <b>2.5</b>
              <span>Years of IT experience</span>
            </div>
            <i />
            <div>
              <b>ITSM</b>
              <span>Platform focus</span>
            </div>
            <i />
            <div>
              <b>JS</b>
              <span>Scripting foundation</span>
            </div>
          </div>
        </div>

        <motion.div
          className="code-card"
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="code-head">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span>problem_task_rule.js</span>
            <Terminal size={15} />
          </div>

          <div className="code-body">
            <div>
              <em>01</em>{" "}
              <strong>if</strong> (current.priority.changesTo(
              <label>&quot;1&quot;</label>)) {"{"}
            </div>
            <div>
              <em>02</em>　 <b>createProblemTask</b>(
              <label>&quot;General&quot;</label>);
            </div>
            <div>
              <em>03</em>　 <b>createProblemTask</b>(
              <label>&quot;Root Cause Analysis&quot;</label>);
            </div>
            <div>
              <em>04</em> {"}"}
            </div>

            <p>// Learning through practical platform exercises</p>

            <footer>
              <span>
                <i /> JavaScript
              </span>
              <span>ServiceNow · Business Rule</span>
            </footer>
          </div>

          <div className="float-chip">
            <Zap size={14} /> Workflow thinking
          </div>
        </motion.div>

        <a className="scroll" href="#about">
          <i /> SCROLL TO EXPLORE <ArrowDownRight size={14} />
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section className="section wrap" id="about">
        <div className="kicker">01 / ABOUT</div>

        <div className="two-col">
          <h2>
            Turning platform
            <br />
            <span className="dim">knowledge into</span>
            <br />
            <span className="gradient">useful solutions.</span>
          </h2>

          <div className="about-copy">
            <p className="large">
              I&apos;m Thirumala Bharga Vallamkonda, an IT
              professional passionate about ServiceNow Development,
              automation, and building practical technology solutions.
            </p>

            <p>
              My journey is driven by curiosity, continuous learning,
              and a desire to transform ideas into working solutions.
              I&apos;m developing my expertise in ServiceNow,
              JavaScript, Business Rules, Script Includes, GlideRecord,
              and ITSM concepts.
            </p>

            <p>
              I&apos;m interested in building reliable, maintainable
              platform solutions that simplify business operations
              and improve workflow efficiency.
            </p>

            <h3>Why SNOWFORGE?</h3>

            <p>
              I chose the name <b>SNOWFORGE</b> because it represents
              my journey as a ServiceNow Developer. <b>SNOW</b>
              represents ServiceNow, the platform I&apos;m passionate
              about, while <b>FORGE</b> represents a place where ideas
              are shaped, skills are refined, and solutions are
              engineered.
            </p>

            <p>
              Together, SNOWFORGE reflects my commitment to learning,
              building, automating, and continuously growing in the
              ServiceNow ecosystem. It is more than a portfolio name;
              it represents the developer I&apos;m working towards
              becoming.
            </p>

            <div className="note">
              <Code2 size={18} />
              Build. Automate. Innovate.
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="section wrap" id="skills">
        <div className="section-head">
          <div>
            <div className="kicker">02 / CAPABILITIES</div>
            <h2>
              Tools of the <span className="gradient">trade.</span>
            </h2>
          </div>

          <p>
            A growing development toolkit centered on the ServiceNow
            platform and its scripting model.
          </p>
        </div>

        <div className="skill-grid">
          {skillGroups.map((s, i) => {
            const I = s.icon;

            return (
              <motion.article
                className="skill"
                key={s.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={reveal}
              >
                <div className="skill-icon">
                  <I />
                </div>

                <small>0{i + 1}</small>
                <h3>{s.title}</h3>

                <div className="tags">
                  {s.items.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section wrap" id="projects">
        <div className="section-head">
          <div>
            <div className="kicker">03 / SELECTED WORK</div>
            <h2>
              Learning by <span className="gradient">building.</span>
            </h2>
          </div>

          <p>
            Hands-on exercises and development explorations that
            demonstrate my growing platform knowledge.
          </p>
        </div>

        <div className="project-list">
          {projects.map((p) => {
            const I = p.icon;

            return (
              <motion.article
                className="project"
                key={p.n}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={reveal}
              >
                <div className="p-num">{p.n}</div>

                <div>
                  <div className="p-kind">{p.kind}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>

                  <ul>
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>

                  <span className="tag">{p.tag}</span>
                </div>

                <div className="p-icon">
                  <I />
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="disclaimer">
          Project descriptions reflect hands-on learning,
          development-instance exercises, and integration explorations.
          They are not presented as independent enterprise production
          deployments.
        </p>
      </section>

      {/* PROFESSIONAL JOURNEY */}
      <section className="section wrap" id="journey">
        <div className="kicker">04 / PROFESSIONAL JOURNEY</div>

        <div className="two-col journey">
          <div>
            <h2>
              Experience with a
              <br />
              <span className="gradient">developer mindset.</span>
            </h2>

            <p className="journey-intro">
              My overall IT experience has helped me understand
              operational processes and the importance of dependable
              service management.
            </p>
          </div>

          <div className="timeline">
            <article>
              <small>2023</small>
              <h3>B.Tech Graduation</h3>
              <p>Electronics & Communication Engineering · JNTUH</p>
            </article>

            <article>
              <small>2.5 YEARS</small>
              <h3>IT Experience</h3>
              <p>
                Enterprise IT operations and ServiceNow-related
                platform exposure.
              </p>
            </article>

            <article>
              <small>CURRENT FOCUS</small>
              <h3>ServiceNow Development</h3>
              <p>
                Building practical skills in Business Rules,
                GlideRecord, Script Includes, and platform
                customization.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact" id="contact">
        <div className="wrap contact-inner">
          <div className="kicker">05 / CONTACT</div>

          <h2>
            Have a platform challenge?
            <br />
            <span className="gradient">Let&apos;s connect.</span>
          </h2>

          <p>
            I&apos;m interested in ServiceNow development opportunities
            and conversations around ITSM, scripting, and workflow
            automation.
          </p>

          <div className="actions">
            <a
              className="btn primary"
              href="mailto:vallamkondabhargav@gmail.com"
            >
              <Mail size={16} /> Email me <ArrowUpRight size={15} />
            </a>

            <a
              className="btn ghost"
              href="https://www.linkedin.com/in/vt-bhargav-developer/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>

            <a
              className="btn ghost"
              href="tel:+918074588232"
            >
              Call: 8074588232 <ArrowUpRight size={15} />
            </a>

            <a
              className="btn ghost"
              href="https://github.com/bhargavnanicaptain"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub <ArrowUpRight size={15} />
            </a>
          </div>

          <footer className="bottom">
            <a className="brand" href="#home">
              <span className="mark">
                S<span>.</span>
              </span>{" "}
              SNOWFORGE
            </a>

            <span>
              Designed for Thirumala Bharga Vallamkonda
            </span>

            <a href="#home">Back to top ↑</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
