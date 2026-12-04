import { ArrowDown, ArrowRight, ArrowUpRight, GitBranch, Braces, Database, Layers3, GraduationCap, Languages } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Reveal } from '@/components/reveal'

const github = 'https://github.com/Astroboy1311'
const skills = [
  { title: 'Frontend', icon: Layers3, items: ['Angular', 'NG-Zorro', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Backend', icon: Braces, items: ['Node.js', 'Express.js', 'RESTful APIs', 'Node-RED'] },
  { title: 'Data & tools', icon: Database, items: ['MongoDB Query Language', 'Python', 'Git', 'Linux', 'Docker', 'Playwright'] },
]
const experience = [
  { role: 'Software Developer', company: 'Dalnex LLP', date: 'Jan 2024 to present', location: 'Pune', bullets: ["Built a real-time barcode tool-tracking feature showing each tool's last known location and full movement history across sites.", 'Built a configurable preventive-maintenance checksheet module for custom inspection checklists and scheduled maintenance.', 'Built 10+ interactive analytics dashboards with NG-Zorro and Angular, backed by secure, validated REST APIs.'] },
  { role: 'AI Evaluation Task Author (Software Engineering)', company: 'Handshake AI', date: 'Oct 2026 to Nov 2026', bullets: ['Designed feature tasks on real open-source repositories in Go, TypeScript, Vue, Python and Rust to test whether frontier coding agents can ship a feature end to end. Five tasks passed the Pass@5 difficulty gate.'] },
  { role: 'AI Evaluation Task Author (Terminal-Bench)', company: 'Handshake AI', date: 'Aug 2026 to Sep 2026', bullets: ['Built terminal-based evaluation tasks across security, ML infrastructure, observability, data engineering and build tooling, each with a broken Docker environment, a reference solution and automated verifiers.'] },
]
const projects = [
  { name: 'DeadlineRadar', number: '01', description: 'Paste any syllabus, email or job post and get every deadline planned: holiday-aware start dates, a calendar file, and a live, replayable diagram of every step the server takes, with chaos mode and resumable runs.', tags: ['Node.js', 'Express', 'PostgreSQL', 'Streaming'], link: 'https://deadline-radar-jpb7.onrender.com', code: 'https://github.com/Astroboy1311/deadline-radar' },
  { name: 'Campus Tickets test suite', number: '02', description: 'A spec-driven Playwright suite that caught all 5 hidden bugs in a ticketing app with zero false alarms.', tags: ['Playwright', 'Testing', 'JavaScript'], link: 'https://astroboy1311.github.io/campus-tickets-bug-hunt/', code: 'https://github.com/Astroboy1311/campus-tickets-bug-hunt' },
  { name: 'Real-time Tool Tracking', number: '03', description: 'Barcode scanning, live location view and movement history for tools across sites.', tags: ['Angular', 'Node.js', 'REST APIs'] },
]

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span />{eyebrow}</p><h2>{title}</h2></div>{description && <p className="section-description">{description}</p>}</div>
}

export default function Page() {
  return <>
    <Navigation />
    <main>
      <section className="hero" id="top">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
            <h1>Vineeth Reddy<br /><span>Pasham<span className="period">.</span></span></h1>
            <p className="hero-role">Full-Stack Developer <span>·</span> Angular, Node.js &amp; Express</p>
            <p className="hero-description">I build real-time tracking systems, configurable workflow tools and analytics dashboards, and I design evaluation tasks that test what frontier AI coding agents can really do.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">View projects <ArrowRight size={17} /></a><a className="button button-outline" href={github} target="_blank" rel="noopener noreferrer"><GitBranch size={17} /> GitHub <ArrowUpRight size={15} /></a></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="code-window"><div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>developer.ts</span><span className="window-symbol">⌘</span></div><div className="code-body"><div><em>01</em><span><b>const</b> developer = {'{'}</span></div><div><em>02</em><span>&nbsp;&nbsp;name: <strong>&apos;Vineeth&apos;</strong>,</span></div><div><em>03</em><span>&nbsp;&nbsp;focus: [</span></div><div><em>04</em><span>&nbsp;&nbsp;&nbsp;&nbsp;<strong>&apos;full-stack&apos;</strong>,</span></div><div><em>05</em><span>&nbsp;&nbsp;&nbsp;&nbsp;<strong>&apos;real-time systems&apos;</strong>,</span></div><div><em>06</em><span>&nbsp;&nbsp;&nbsp;&nbsp;<strong>&apos;AI evaluations&apos;</strong></span></div><div><em>07</em><span>&nbsp;&nbsp;],</span></div><div><em>08</em><span>&nbsp;&nbsp;building: <b>true</b></span></div><div><em>09</em><span>{'}'}</span></div></div><div className="window-bottom"><span><i /> ALL SYSTEMS READY</span><span>FULL-STACK DEVELOPMENT</span></div></div>
            <div className="art-corner corner-top" /><div className="art-corner corner-bottom" />
          </div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </div>
      </section>
      <section id="about" className="section about-section"><div className="container"><Reveal><div className="about-layout"><SectionHeading eyebrow="A LITTLE INTRODUCTION" title="About me" /><div className="about-copy"><p>Motivated full-stack developer with hands-on experience building scalable applications using Angular and Node.js/Express, specializing in real-time tracking systems, configurable workflow tools and interactive analytics dashboards.</p><p>Skilled in designing secure RESTful APIs and delivering intuitive, high-performance interfaces for operational and business-critical web applications.</p><div className="about-note"><span /> Based in Pune, India <span className="note-divider">/</span> Building for the web</div></div></div></Reveal></div></section>
      <section id="skills" className="section skills-section"><div className="container"><Reveal><SectionHeading eyebrow="THE TOOLKIT" title="Skills & technologies" description="The tools I use to turn complex problems into useful, reliable software." /></Reveal><div className="skills-grid">{skills.map(({ title, icon: Icon, items }) => <Reveal key={title}><article className="skill-card"><div className="skill-icon"><Icon size={21} /></div><h3>{title}</h3><div className="pills">{items.map(item => <span className="pill" key={item}>{item}</span>)}</div></article></Reveal>)}</div></div></section>
      <section id="experience" className="section"><div className="container"><Reveal><SectionHeading eyebrow="THE JOURNEY" title="Experience" description="Building practical products and pushing the boundaries of what coding agents can do." /></Reveal><div className="timeline">{experience.map((job) => <Reveal key={job.role}><article className="experience-card"><div className="timeline-marker" /><div className="experience-meta"><span>{job.date}</span>{job.location && <span>{job.location}</span>}</div><div className="experience-content"><h3>{job.role}</h3><p className="company">{job.company}</p><ul>{job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div></article></Reveal>)}</div></div></section>
      <section id="projects" className="section projects-section"><div className="container"><Reveal><SectionHeading eyebrow="SELECTED WORK" title="Projects" description="A few things I’ve built, tested, and brought to life." /></Reveal><div className="project-grid">{projects.map(project => <Reveal key={project.name}><article className="project-card"><div className="project-top"><span className="project-number">PROJECT / {project.number}</span>{project.link && <ArrowUpRight size={21} />}</div><h3>{project.link ? <a className="text-inherit" href={project.link} target="_blank" rel="noopener noreferrer">{project.name}</a> : project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.link ? <><a href={project.link} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight size={15} /></a><a href={project.code} target="_blank" rel="noopener noreferrer">Code <ArrowUpRight size={15} /></a></> : <span className="work-label">Built at Dalnex</span>}</div></article></Reveal>)}</div></div></section>
      <section className="section details-section"><div className="container details-grid"><Reveal><div className="detail-block"><div className="detail-icon"><GraduationCap size={22} /></div><div><p className="eyebrow"><span /> EDUCATION</p><h2>Bachelor&apos;s</h2><p>Vignana Bharathi Institute of Technology</p><p className="detail-muted">2019 to 2022</p></div></div></Reveal><Reveal><div className="detail-block"><div className="detail-icon"><Languages size={22} /></div><div><p className="eyebrow"><span /> LANGUAGES</p><h2>How I communicate</h2><p>English <span className="detail-muted">(full professional)</span><br />Hindi <span className="detail-muted">(professional working)</span><br />Telugu <span className="detail-muted">(native)</span></p></div></div></Reveal></div></section>
      <section id="contact" className="contact-section"><div className="container contact-inner"><Reveal><div><p className="eyebrow"><span /> LET&apos;S CONNECT</p><h2>Let&apos;s build something<br /><span>that matters.</span></h2><p>Open to software developer roles.</p><a className="button button-primary" href={github} target="_blank" rel="noopener noreferrer"><GitBranch size={17} /> Find me on GitHub <ArrowUpRight size={16} /></a></div></Reveal><div className="contact-mark" aria-hidden="true">VRP<span>.</span></div></div></section>
    </main>
    <footer><div className="container footer-inner"><span>© 2026 Vineeth Reddy Pasham</span><div className="flex items-center gap-5"><a className="inline-flex items-center gap-2" href="https://github.com/Astroboy1311/portfolio" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/github/dark.svg" alt="" width="14" height="14" />View source</a><a href="#top">Back to top ↑</a></div></div></footer>
  </>
}
