import { useEffect, useState } from "react"
import { FaPython, FaJava, FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaGitAlt, FaGithub, FaLinux, FaReact, FaServer, FaCheckCircle, FaCopy, FaNetworkWired, FaCode, FaPhone, FaMapMarkerAlt } from "react-icons/fa"
import { SiDjango, SiMysql, SiSqlite } from "react-icons/si"
import { DiDatabase } from "react-icons/di"
import { MdEmail } from "react-icons/md"
import { IoSend } from "react-icons/io5"

const FORMSPREE_FORM_ID = "mdalwwvy"
const isFormConfigured = FORMSPREE_FORM_ID && FORMSPREE_FORM_ID !== "YOUR_FORMSPREE_FORM_ID"

function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("General Inquiry")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState("idle")

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    if (!isFormConfigured) {
      setStatus("sending")
      const mailto = `mailto:bhargav.patel.ce@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`
      window.location.href = mailto
      setStatus("success")
      setName(""); setEmail(""); setSubject("General Inquiry"); setMessage("")
      return
    }
    setStatus("sending")
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, message, _replyto: email, _subject: subject }),
      })
      if (res.ok) {
        setStatus("success")
        setName(""); setEmail(""); setSubject("General Inquiry"); setMessage("")
      } else setStatus("error")
    } catch (_) {
      setStatus("error")
    }
  }

  return (
    <div className="jules-contact-form">
      {status === "success" && (
        <div className="jules-form-success" role="alert">
          {isFormConfigured ? "Thanks! Your message was sent." : "Your email app should open—click Send there to email me."}
        </div>
      )}
      {status === "error" && (
        <div className="jules-form-error" role="alert">
          Something went wrong. Please email bhargav.patel.ce@gmail.com
        </div>
      )}
      <form onSubmit={handleSubmit} className="jules-form">
        <label htmlFor="jules-name">Name *</label>
        <input id="jules-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
        <label htmlFor="jules-email">Email *</label>
        <input id="jules-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        <label htmlFor="jules-subject">Subject</label>
        <select id="jules-subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="General Inquiry">General Inquiry</option>
          <option value="Job Opportunity">Job Opportunity</option>
          <option value="Collaboration">Collaboration</option>
          <option value="Other">Other</option>
        </select>
        <label htmlFor="jules-message">Message *</label>
        <textarea id="jules-message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message..." rows={5} required />
        <button type="submit" className="jules-btn jules-btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Message"}
          {status !== "sending" && <IoSend className="jules-btn-icon" aria-hidden />}
        </button>
      </form>
    </div>
  )
}

const SECTION_CONTENT = {
  about: {
    objective: "Computer Science M.S. graduate with hands-on full-stack development and software testing experience. I build reliable web applications and business data workflows with Python, Django, React, JavaScript, MySQL, and REST APIs, with strengths in careful debugging, clear documentation, and dependable follow-through in Agile teams.",
    highlights: [
      "Live AI LinkedIn post + image generator published at aiadsbypatel.online.",
      "Inventory, order, customer, and sales workflows backed by normalized MySQL design.",
      "Django job portal with role-based authentication, search, applications, and resume uploads.",
      "Manual testing, defect tracking, Agile sprints, and Git/GitHub pull-request workflows.",
    ],
    education: [
      { degree: "Master of Science in Computer Science · GPA 3.75/4.0", school: "Rowan University", period: "Aug. 2024 – May 2026" },
      { degree: "Bachelor of Engineering in Computer Engineering", school: "Gujarat Technological University", period: "March 2021 – May 2024" },
    ],
    experience: [
      { role: "Full Stack Engineer", company: "Crest Infotech · Ahmedabad, India", period: "Jan. 2023 – Apr. 2024", points: ["Developed and integrated Django backend services with MySQL databases and REST endpoints for reliable application data flow.", "Built responsive, cross-browser pages from design mockups using HTML, CSS, and JavaScript.", "Investigated QA-reported defects, verified fixes before release, and collaborated in two-week Agile sprints using Git/GitHub pull requests."] },
      { role: "Software Engineer", company: "QSpiders · Ahmedabad, India", period: "Jan. 2022 – Dec. 2022", points: ["Developed an online laptop retail application with product catalog, shopping cart, and checkout workflows.", "Translated business requirements into working features using Java, HTML, CSS, JavaScript, Bootstrap, and SQL.", "Created and executed manual test cases, documented defects, and checked acceptance criteria before release."] },
    ],
    certifications: [
      { name: "Data Science & Machine Learning Basic to Advance", pdf: "Data-Science-and-Machine-Learning-Basic-to-Advance.pdf" },
      { name: "Python for beginners – Learn all the basics of python", pdf: "Python for Beginners.pdf" },
      { name: "HTML and CSS for Beginners from Basic to Advance", pdf: "HTML and CSS for Beginners from Basic to Advance.pdf" },
      { name: "Network Ethical Hacking for Beginners (Kali-Hands-on)", pdf: "Network Ethical Hacking for beginners(Kali-Hands-on).pdf" },
      { name: "Practical Cisco Networking Labs in Cisco Packet Tracer", pdf: "Practical Cisco Networking.pdf" },
      { name: "CSS for Beginners", pdf: "CSS for Beginners.pdf" },
    ],
  },
  projects: [
    { title: "AI LinkedIn Post + Image Generator", category: "AI", tech: "Python · Web App · Gemini · Replicate", highlight: "Live product", featured: true, description: "Built and published a live web tool that generates LinkedIn post copy and matching header images from a topic and tone, with server-side AI keys and a copy-ready publishing flow.", url: "https://aiadsbypatel.online" },
    { title: "Inventory Management System", category: "Web", tech: "MySQL · SQL · PHP · JavaScript", highlight: "Business workflow", description: "Designed a normalized relational database for inventory, orders, customers, and sales transactions, with multi-table joins and stored procedures for stock visibility and sales reporting.", url: "https://github.com/bhargavpatel0201/InventoryManagementSystem" },
    { title: "Job Portal Web Application", category: "Web", tech: "Python · Django · MySQL · Bootstrap", highlight: "Full-stack app", description: "Built a recruitment platform with role-based authentication for recruiters and job seekers, job posting and search, applications, resume uploads, and organized Django ORM data models.", url: "https://github.com/bhargavpatel0201/JobPortal" },
    { title: "Chef-Centric Website Redesign", category: "Web", tech: "React · JavaScript · Responsive UI", highlight: "Live demo", description: "Redesigned a chef-focused website with React, emphasizing modern UI, visual hierarchy, and responsive layout across screen sizes.", url: "https://redesign-react.vercel.app/" },
    { title: "Earthquake Prediction and Risk Analysis", category: "Data", tech: "Python · R · Data Mining", highlight: "Data analysis", description: "Analyzed historical earthquake data to identify patterns, predict magnitudes, and highlight high-risk regions for improved disaster preparedness.", url: "https://github.com/bhargavpatel0201/Earthquake-Prediction-and-Risk-Analysis" },
  ],
  skills: {
    Languages: [
      { icon: FaPython, name: "Python" },
      { icon: FaJava, name: "Java" },
      { icon: DiDatabase, name: "SQL" },
    ],
    Framework: [
      { icon: SiDjango, name: "Django" },
      { icon: FaReact, name: "React" },
      { icon: FaServer, name: "REST APIs" },
    ],
    Frontend: [
      { icon: FaHtml5, name: "HTML" },
      { icon: FaCss3Alt, name: "CSS" },
      { icon: FaJs, name: "JavaScript" },
      { icon: FaBootstrap, name: "Bootstrap" },
    ],
    Database: [
      { icon: SiMysql, name: "MySQL" },
      { icon: SiSqlite, name: "SQLite" },
    ],
    "Tools & Platforms": [
      { icon: FaGitAlt, name: "Git" },
      { icon: FaGithub, name: "GitHub" },
      { icon: FaLinux, name: "Linux" },
      { icon: FaCode, name: "VS Code" },
      { icon: FaCode, name: "Vercel" },
    ],
    "Core Concepts": [
      { icon: FaCode, name: "Data Structures" },
      { icon: FaCode, name: "OOP" },
      { icon: FaNetworkWired, name: "Computer Networks" },
      { icon: FaCode, name: "Agile Methodology" },
      { icon: FaCheckCircle, name: "Manual & Functional Testing" },
      { icon: FaCode, name: "SDLC & Debugging" },
    ],
  },
  contact: [
    { label: "GitHub", url: "https://github.com/bhargavpatel0201", icon: FaGithub },
    { label: "Email", url: "mailto:bhargav.patel.ce@gmail.com", icon: MdEmail },
    { label: "Phone", url: "tel:+18565264244", icon: FaPhone },
    { label: "Resume", url: "/BHARGAV_RESUME.pdf", icon: FaCode, download: "Bhargav_Patel_Resume.pdf" },
  ],
}

export default function PageContent({ scrollToId }) {
  const content = SECTION_CONTENT
  const [projectFilter, setProjectFilter] = useState("All")
  const [emailCopied, setEmailCopied] = useState(false)
  const visibleProjects = projectFilter === "All" ? content.projects : content.projects.filter((project) => project.category === projectFilter)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("bhargav.patel.ce@gmail.com")
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2500)
    } catch (_) {
      window.location.href = "mailto:bhargav.patel.ce@gmail.com"
    }
  }

  useEffect(() => {
    const els = document.querySelectorAll(".jules-section-head, .jules-lead, .jules-card, .jules-work-card, .jules-skill-category, .jules-contact-form")
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("jules-visible")
        })
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    )
    els.forEach((el) => {
      io.observe(el)
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.9) el.classList.add("jules-visible")
    })
    return () => io.disconnect()
  }, [])

  return (
    <>
      <section id="about" className="jules-section">
        <div className="jules-container">
          <h2 className="jules-section-head">About me</h2>
          <p className="jules-lead">{content.about.objective}</p>
          <div className="jules-highlights">
            {content.about.highlights.map((h, i) => (
              <div key={i} className="jules-highlight-pill">
                <span>{h}</span>
              </div>
            ))}
          </div>
          <div className="jules-about-grid">
            <section className="jules-card jules-card-education">
              <div className="jules-card-header">
                <h3 className="jules-h3">Education</h3>
              </div>
              <div className="jules-edu-list">
                {content.about.education.map((e, i) => (
                  <article key={i} className="jules-edu-item">
                    <div className="jules-edu-accent" aria-hidden="true" />
                    <div className="jules-edu-body">
                      <strong className="jules-edu-school">{e.school}</strong>
                      <span className="jules-edu-degree">{e.degree}</span>
                      <span className="jules-edu-period">{e.period}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="jules-card jules-card-experience">
              <div className="jules-card-header">
                <h3 className="jules-h3">Experience</h3>
              </div>
              <div className="jules-exp-list">
                {content.about.experience.map((exp, i) => (
                  <article key={i} className="jules-exp-item">
                    <header className="jules-exp-header">
                      <div>
                        <h4 className="jules-exp-role">{exp.role}</h4>
                        <p className="jules-exp-company">{exp.company}</p>
                      </div>
                      <span className="jules-exp-period">{exp.period}</span>
                    </header>
                    <ul className="jules-exp-points">
                      {exp.points.map((p, j) => <li key={j}>{p}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </div>

        </div>
      </section>

      <section id="work" className="jules-section jules-section-alt">
        <div className="jules-container">
          <h2 className="jules-section-head">Selected work</h2>
          <p className="jules-lead">A live AI product, full-stack business applications, and data projects — built to show practical software delivery.</p>
          <div className="jules-project-filters" role="group" aria-label="Filter projects">
            {["All", "AI", "Web", "Data"].map((filter) => (
              <button key={filter} type="button" className={projectFilter === filter ? "jules-filter-btn jules-filter-btn-active" : "jules-filter-btn"} onClick={() => setProjectFilter(filter)} aria-pressed={projectFilter === filter}>{filter} ({filter === "All" ? content.projects.length : content.projects.filter((project) => project.category === filter).length})</button>
            ))}
          </div>
          <p className="jules-project-status" role="status">Showing {visibleProjects.length} {projectFilter === "All" ? "projects" : `${projectFilter} project${visibleProjects.length === 1 ? "" : "s"}`}</p>
          <div className="jules-work-grid">
            {visibleProjects.map((p, i) => {
              const Wrapper = p.url ? "a" : "article"
              const wrapperProps = p.url
                ? { href: p.url, target: "_blank", rel: "noopener noreferrer", className: p.featured ? "jules-work-card jules-work-card-featured jules-visible" : "jules-work-card jules-visible" }
                : { className: p.featured ? "jules-work-card jules-work-card-featured jules-visible" : "jules-work-card jules-visible" }
              return (
                <Wrapper key={i} {...wrapperProps}>
                  <span className="jules-work-tech">{p.tech}</span>
                  {p.highlight && <span className="jules-work-highlight">{p.highlight}</span>}
                  {p.inProgress && <span className="jules-work-badge">Work in progress</span>}
                  <h3 className="jules-work-title">{p.title}</h3>
                  <p>{p.description}</p>
                  {p.url && <span className="jules-project-link">{p.category === "AI" ? "Open live AI tool" : "Open project"} ↗</span>}
                </Wrapper>
              )
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="jules-section">
        <div className="jules-container">
          <h2 className="jules-section-head">Tech stack & tools I use</h2>
          <div className="jules-skills-grid">
            {Object.entries(content.skills).map(([categoryName, skillList]) => (
              <div key={categoryName} className="jules-skill-category">
                <h3 className="jules-h3">{categoryName}</h3>
                <div className="jules-skill-icons">
                  {skillList.map((skill, idx) => {
                    const Icon = skill.icon
                    return (
                      <div key={idx} className="jules-skill-item">
                        <Icon className="jules-skill-icon" />
                        <span>{skill.name}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="jules-section jules-section-contact">
        <div className="jules-container jules-contact-wrap">
          <div className="jules-contact-intro">
            <h2 className="jules-section-head">Connect <em>with me</em></h2>
            <p className="jules-lead">I am open to entry-level software engineering opportunities. Send me a message about a role, project, or collaboration.</p>
            <ContactForm />
          </div>
          <div className="jules-connect">
            <p className="jules-connect-label">Or connect with me</p>
            <div className="jules-connect-grid">
              {content.contact.map((c, i) => {
                const Icon = c.icon
                const isDownload = c.download != null
                return (
                  <a
                    key={i}
                    href={c.url}
                    {...(isDownload ? { download: c.download } : { target: "_blank", rel: "noopener noreferrer" })}
                    className="jules-connect-card"
                  >
                    <Icon className="jules-connect-icon" />
                    <span>{c.label}</span>
                  </a>
                )
              })}
            </div>
            <button type="button" className="jules-copy-email" onClick={copyEmail}><FaCopy aria-hidden /> {emailCopied ? "Email copied ✓" : "Copy email"}</button>
            <p className="jules-contact-details">bhargav.patel.ce@gmail.com · <a href="tel:+18565264244">+1 856-526-4244</a></p>
          </div>
        </div>
      </section>

      <footer className="jules-footer">
        <div className="jules-container jules-footer-inner">
          <nav className="jules-footer-links">
            <span>Work</span>
            <button type="button" onClick={() => scrollToId("work")}>Projects</button>
          </nav>
          <nav className="jules-footer-connect">
            <span>Connect</span>
            <a href="mailto:bhargav.patel.ce@gmail.com">Email</a>
            <a href="https://github.com/bhargavpatel0201" target="_blank" rel="noopener noreferrer">GitHub</a>
          </nav>
          <p className="jules-footer-credit">© {new Date().getFullYear()} Bhargav Patel · Software Developer</p>
        </div>
      </footer>
    </>
  )
}
