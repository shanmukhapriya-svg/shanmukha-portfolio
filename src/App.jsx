
import React, { useState } from "react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    { name: "C Programming", icon: "⌘", level: "Programming" },
    { name: "Java", icon: "☕", level: "Programming" },
    { name: "Python", icon: "🐍", level: "Programming" },
    { name: "Frontend Development", icon: "✦", level: "Web Development" }
  ];

  const projects = [
    {
      number: "01",
      category: "ARTIFICIAL INTELLIGENCE",
      title: "AI Student Personalized Assistant",
      description:
        "An intelligent student assistant designed to make academic life easier. It helps students organize their studies, create personalized study plans, manage tasks and build better learning routines.",
      tags: ["AI / ML", "Python", "Student Productivity"],
      symbol: "✧"
    },
    {
      number: "02",
      category: "JAVA DEVELOPMENT",
      title: "Java Hotel Management System",
      description:
        "A hotel management application developed using Java to simplify hotel operations. It focuses on managing room bookings, customer information and hotel services through an organized system.",
      tags: ["Java", "OOP", "Management System"],
      symbol: "⌘"
    }
  ];

  const education = [
    {
      year: "PRESENT",
      title: "B.Tech – Artificial Intelligence & Machine Learning",
      institution: "Sreenidhi University",
      detail: "Second Year · First Year CGPA: 9.4",
      number: "01"
    },
    {
      year: "COMPLETED",
      title: "Intermediate – 12th Grade",
      institution: "Nano Junior College",
      detail: "Academic Percentage: 94%",
      number: "02"
    }
  ];

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      scroll-behavior: smooth;
    }

    body {
      background: #0c0914;
      color: #f5efff;
      font-family: 'DM Sans', sans-serif;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button {
      font-family: inherit;
    }

    .app {
      min-height: 100vh;
      overflow: hidden;
      background:
        radial-gradient(ellipse at 80% 5%, rgba(112, 57, 180, .15), transparent 35%),
        radial-gradient(ellipse at 5% 55%, rgba(91, 43, 142, .10), transparent 35%),
        #0c0914;
    }

    .navbar {
      position: sticky;
      top: 0;
      z-index: 20;
      min-height: 76px;
      padding: 0 9%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(12, 9, 20, .88);
      backdrop-filter: blur(18px);
      border-bottom: 1px solid rgba(190, 150, 255, .12);
    }

    .logo {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 23px;
      font-weight: 700;
      color: white;
      letter-spacing: -1px;
    }

    .logo span {
      color: #bd8cff;
    }

    .navlinks {
      display: flex;
      align-items: center;
      gap: 30px;
    }

    .navlinks a {
      font-size: 13px;
      color: #c1b7d0;
      transition: .3s;
    }

    .navlinks a:hover {
      color: #d3a9ff;
    }

    .nav-contact {
      border: 1px solid #a76be7;
      border-radius: 30px;
      padding: 10px 19px;
      color: #e0c5ff !important;
    }

    .menu-button {
      display: none;
      border: 1px solid #6b4b88;
      background: transparent;
      color: white;
      padding: 8px 12px;
      border-radius: 9px;
      font-size: 20px;
      cursor: pointer;
    }

    .hero {
      min-height: 660px;
      padding: 110px 10% 100px;
      display: flex;
      align-items: center;
      position: relative;
    }

    .hero-content {
      max-width: 820px;
      position: relative;
      z-index: 2;
    }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      border: 1px solid rgba(188, 136, 255, .3);
      background: rgba(129, 77, 180, .12);
      border-radius: 30px;
      color: #d5b5ff;
      font-size: 12px;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 32px;
    }

    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #c38bff;
      box-shadow: 0 0 12px #c38bff;
    }

    .hero h1 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(48px, 7.5vw, 91px);
      line-height: 1.05;
      letter-spacing: -5px;
      margin-bottom: 24px;
    }

    .gradient-text {
      background: linear-gradient(100deg, #cba1ff, #9562e9, #f0b4f5);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .hero-description {
      max-width: 610px;
      color: #b7aabd;
      font-size: 16px;
      line-height: 1.9;
      margin-bottom: 32px;
    }

    .hero-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
    }

    .primary-btn, .secondary-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 14px 24px;
      border-radius: 9px;
      font-weight: 700;
      font-size: 13px;
      transition: .3s;
    }

    .primary-btn {
      background: linear-gradient(110deg, #9c65dc, #7543b6);
      color: white;
      box-shadow: 0 8px 28px rgba(130, 72, 190, .25);
    }

    .secondary-btn {
      border: 1px solid #6b527f;
      color: #e3d2f5;
    }

    .primary-btn:hover, .secondary-btn:hover {
      transform: translateY(-4px);
    }

    .hero-glow {
      position: absolute;
      width: 330px;
      height: 330px;
      right: 8%;
      top: 22%;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(133, 77, 198, .18), transparent 70%);
      pointer-events: none;
    }

    .hero-orbit {
      position: absolute;
      right: 12%;
      top: 32%;
      width: 200px;
      height: 200px;
      border: 1px solid rgba(183, 130, 244, .16);
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: rgba(208, 166, 255, .65);
      font-size: 100px;
      font-family: 'Space Grotesk', sans-serif;
      transform: rotate(-12deg);
    }

    .hero-orbit::before {
      content: "";
      position: absolute;
      inset: 18px;
      border: 1px dashed rgba(183, 130, 244, .22);
      border-radius: 50%;
    }

    .section {
      padding: 100px 10%;
      scroll-margin-top: 70px;
    }

    .section-label {
      color: #b78aeb;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 15px;
    }

    .section-heading {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(32px, 4vw, 48px);
      letter-spacing: -1.8px;
      margin-bottom: 18px;
    }

    .section-subtitle {
      color: #aa9bb7;
      line-height: 1.8;
      max-width: 600px;
      font-size: 14px;
    }

    .about-section {
      background: rgba(255,255,255,.018);
      border-top: 1px solid rgba(190, 150, 255, .08);
      border-bottom: 1px solid rgba(190, 150, 255, .08);
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1.2fr .8fr;
      gap: 55px;
      align-items: center;
      margin-top: 35px;
    }

    .about-text {
      color: #bdb1c9;
      font-size: 15px;
      line-height: 2;
    }

    .about-text p {
      margin-bottom: 17px;
    }

    .about-card {
      border: 1px solid rgba(192, 147, 255, .2);
      border-radius: 17px;
      background: linear-gradient(140deg, rgba(123, 76, 165, .18), rgba(35, 23, 47, .55));
      padding: 30px;
    }

    .about-card .big-number {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 48px;
      color: #d4aaff;
      font-weight: 700;
    }

    .about-card h3 {
      margin: 7px 0 12px;
      font-size: 18px;
    }

    .about-card p {
      font-size: 13px;
      color: #b6a6c5;
      line-height: 1.8;
    }

    .education-list {
      margin-top: 45px;
      display: grid;
      gap: 18px;
    }

    .education-card {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 27px;
      border: 1px solid rgba(192, 147, 255, .14);
      background: rgba(255,255,255,.025);
      border-radius: 14px;
      transition: .3s;
    }

    .education-card:hover {
      border-color: rgba(190, 140, 255, .5);
      transform: translateX(5px);
    }

    .education-number {
      min-width: 55px;
      height: 55px;
      display: grid;
      place-items: center;
      border-radius: 13px;
      color: #d3adff;
      background: rgba(146, 90, 199, .18);
      font-weight: 700;
    }

    .education-card h3 {
      font-size: 17px;
      margin: 7px 0;
    }

    .education-card p {
      color: #ad9eb9;
      font-size: 13px;
      line-height: 1.7;
    }

    .education-year {
      color: #c99bff;
      font-size: 10px;
      letter-spacing: 2px;
      font-weight: 700;
    }

    .skills-section {
      background: rgba(255,255,255,.018);
      border-top: 1px solid rgba(190, 150, 255, .08);
      border-bottom: 1px solid rgba(190, 150, 255, .08);
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 17px;
      margin-top: 42px;
    }

    .skill-card {
      padding: 27px 20px;
      border: 1px solid rgba(192, 147, 255, .15);
      border-radius: 13px;
      background: linear-gradient(145deg, rgba(100, 60, 140, .14), rgba(255,255,255,.02));
      transition: .3s;
    }

    .skill-card:hover {
      transform: translateY(-7px);
      border-color: #a66ddc;
    }

    .skill-icon {
      font-size: 27px;
      margin-bottom: 19px;
      color: #d4adff;
    }

    .skill-card h3 {
      font-size: 15px;
      margin-bottom: 8px;
    }

    .skill-card p {
      color: #9f90aa;
      font-size: 11px;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 23px;
      margin-top: 42px;
    }

    .project-card {
      border: 1px solid rgba(190, 145, 255, .18);
      border-radius: 17px;
      overflow: hidden;
      background: linear-gradient(145deg, rgba(88, 52, 120, .17), rgba(255,255,255,.025));
      transition: .35s;
    }

    .project-card:hover {
      transform: translateY(-7px);
      border-color: rgba(193, 143, 255, .55);
      box-shadow: 0 15px 40px rgba(0,0,0,.2);
    }

    .project-top {
      height: 150px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 30px;
      background: radial-gradient(circle at 80% 50%, rgba(160, 103, 214, .25), transparent 50%);
      border-bottom: 1px solid rgba(190, 145, 255, .1);
    }

    .project-symbol {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 72px;
      color: rgba(207, 166, 255, .65);
    }

    .project-index {
      font-size: 13px;
      letter-spacing: 2px;
      color: #bd94e6;
    }

    .project-body {
      padding: 27px;
    }

    .project-category {
      color: #c397ed;
      font-size: 10px;
      letter-spacing: 2px;
      font-weight: 700;
    }

    .project-body h3 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 21px;
      margin: 13px 0;
      line-height: 1.4;
    }

    .project-body p {
      color: #aa9db5;
      font-size: 13px;
      line-height: 1.9;
      min-height: 100px;
    }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 23px;
    }

    .tag {
      background: rgba(159, 102, 204, .13);
      border: 1px solid rgba(187, 138, 235, .16);
      color: #d2b4ef;
      border-radius: 30px;
      padding: 7px 11px;
      font-size: 10px;
    }

    .contact-section {
      background:
        radial-gradient(ellipse at 50% 100%, rgba(115, 61, 166, .16), transparent 55%);
      text-align: center;
    }

    .contact-section .section-subtitle {
      margin: 0 auto;
    }

    .contact-grid {
      max-width: 820px;
      margin: 45px auto 0;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 14px;
      text-align: left;
    }

    .contact-card {
      padding: 21px;
      border: 1px solid rgba(190, 145, 255, .17);
      border-radius: 12px;
      background: rgba(255,255,255,.025);
      transition: .3s;
      overflow-wrap: anywhere;
    }

    .contact-card:hover {
      background: rgba(132, 84, 174, .13);
      border-color: #a777d5;
    }

    .contact-label {
      color: #b48cdb;
      font-size: 10px;
      letter-spacing: 2px;
      margin-bottom: 9px;
      font-weight: 700;
    }

    .contact-value {
      color: #eee4f8;
      font-size: 13px;
    }

    .footer {
      padding: 28px 10%;
      border-top: 1px solid rgba(190, 145, 255, .12);
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #93849f;
      font-size: 11px;
    }

    .footer strong {
      color: #d2a8ff;
    }

    @media (max-width: 850px) {
      .navbar {
        padding: 0 6%;
      }

      .hero {
        padding-left: 7%;
        padding-right: 7%;
      }

      .hero-orbit {
        opacity: .35;
        right: 5%;
      }

      .section {
        padding: 80px 7%;
      }

      .skills-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .about-grid {
        gap: 25px;
      }
    }

    @media (max-width: 650px) {
      .navbar {
        min-height: 68px;
      }

      .menu-button {
        display: block;
      }

      .navlinks {
        display: none;
        position: absolute;
        top: 67px;
        left: 0;
        width: 100%;
        padding: 25px;
        background: #171020;
        border-bottom: 1px solid #463053;
        flex-direction: column;
        gap: 22px;
      }

      .navlinks.open {
        display: flex;
      }

      .hero {
        min-height: 590px;
        padding-top: 90px;
        padding-bottom: 80px;
      }

      .hero h1 {
        font-size: 55px;
        letter-spacing: -3px;
      }

      .hero-orbit {
        width: 130px;
        height: 130px;
        top: 12%;
        right: -10px;
        font-size: 60px;
        opacity: .2;
      }

      .hero-description {
        font-size: 14px;
      }

      .about-grid, .projects-grid {
        grid-template-columns: 1fr;
      }

      .skills-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .education-card {
        align-items: flex-start;
        padding: 20px;
        gap: 15px;
      }

      .education-card h3 {
        font-size: 14px;
      }

      .contact-grid {
        grid-template-columns: 1fr;
      }

      .footer {
        flex-direction: column;
        gap: 12px;
        text-align: center;
      }
    }

    @media (max-width: 380px) {
      .skills-grid {
        grid-template-columns: 1fr;
      }

      .hero h1 {
        font-size: 45px;
      }
    }
  `;

  return (
    <div className="app">
      <style>{styles}</style>

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">SP<span>.</span></a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div className={`navlinks ${menuOpen ? "open" : ""}`}>
          {["Home", "About", "Education", "Skills", "Projects"].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's Connect ↗
          </a>
        </div>
      </nav>

      {/* HOME */}
      <section className="hero" id="home">
        <div className="hero-glow"></div>
        <div className="hero-orbit">SP</div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="dot"></span>
            AIML STUDENT · DEVELOPER IN PROGRESS
          </div>

          <h1>
            Hi, I'm <br />
            <span className="gradient-text">Shanmukha</span>
            <br />
            Priya.
          </h1>

          <p className="hero-description">
            A curious mind exploring the world of technology,
            artificial intelligence and software development.
            Currently pursuing my B.Tech in Artificial Intelligence
            and Machine Learning at Sreenidhi University.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>
            <a href="#contact" className="secondary-btn">
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <h2 className="section-heading">
          A little about <span className="gradient-text">myself.</span>
        </h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              Hello! I'm C. Shanmukha Priya, a second-year
              Artificial Intelligence and Machine Learning student
              at Sreenidhi University.
            </p>
            <p>
              I'm interested in exploring how technology can
              solve real-world problems. I enjoy learning
              programming, understanding new concepts and
              turning ideas into practical projects.
            </p>
            <p>
              From programming in C, Java and Python to exploring
              frontend development, I'm continuously working
              towards improving my technical knowledge and
              becoming a better developer.
            </p>
          </div>

          <div className="about-card">
            <div className="big-number">9.4</div>
            <h3>First Year CGPA</h3>
            <p>
              Building a strong academic foundation while
              exploring technology and developing my skills.
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <div className="section-label">02 / EDUCATION</div>
        <h2 className="section-heading">
          My academic <span className="gradient-text">journey.</span>
        </h2>
        <p className="section-subtitle">
          Every step has been an opportunity to learn,
          grow and build a stronger foundation.
        </p>

        <div className="education-list">
          {education.map(item => (
            <div className="education-card" key={item.number}>
              <div className="education-number">{item.number}</div>
              <div>
                <div className="education-year">{item.year}</div>
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="section-label">03 / MY SKILLS</div>
        <h2 className="section-heading">
          Technologies I <span className="gradient-text">work with.</span>
        </h2>
        <p className="section-subtitle">
          A growing collection of technical skills that I'm
          learning and developing through practice and projects.
        </p>

        <div className="skills-grid">
          {skills.map(skill => (
            <div className="skill-card" key={skill.name}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="section-label">04 / SELECTED WORK</div>
        <h2 className="section-heading">
          Things I've <span className="gradient-text">created.</span>
        </h2>
        <p className="section-subtitle">
          A glimpse into my project work, where I explore
          programming concepts and turn ideas into applications.
        </p>

        <div className="projects-grid">
          {projects.map(project => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <div className="project-symbol">{project.symbol}</div>
                <div className="project-index">{project.number} / 02</div>
              </div>

              <div className="project-body">
                <div className="project-category">
                  {project.category}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tags">
                  {project.tags.map(tag => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="section-label">05 / CONTACT</div>
        <h2 className="section-heading">
          Let's create something <span className="gradient-text">great.</span>
        </h2>
        <p className="section-subtitle">
          Have an idea, an opportunity or just want to connect?
          I'd love to hear from you!
        </p>

        <div className="contact-grid">
          <a className="contact-card" href="tel:+916281565746">
            <div className="contact-label">PHONE</div>
            <div className="contact-value">+91 6281565746</div>
          </a>

          <a
            className="contact-card"
            href="mailto:shanmukhapriya.choppari@gmail.com"
          >
            <div className="contact-label">EMAIL</div>
            <div className="contact-value">
              shanmukhapriya.choppari@gmail.com
            </div>
          </a>

          <a
            className="contact-card"
            href="https://www.linkedin.com/in/shanmukha-priya-choppari-a9432b383/"
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-label">LINKEDIN ↗</div>
            <div className="contact-value">Connect with me</div>
          </a>

          <a
            className="contact-card"
            href="https://github.com/shanmukhapriya-svg"
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-label">GITHUB ↗</div>
            <div className="contact-value">shanmukhapriya-svg</div>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>© 2026 <strong>C. Shanmukha Priya</strong></div>
        <div>Designed with curiosity & built with React.js 💜</div>
      </footer>
    </div>
  );
}
