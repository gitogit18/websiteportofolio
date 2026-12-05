
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import CreativePortfolio from './components/CreativePortfolio'

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa6'

import './App.css'

function App() {
  const [isCreative, setIsCreative] = useState(false)

  // Replay the reveal animation whenever a marked element enters the viewport.
  // Removing the class on exit resets the element for the next scroll into view.
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(
      '.book-front [data-scroll-reveal]'
    )

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
          } else {
            entry.target.classList.remove('is-revealed')
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    revealElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [isCreative])

  return (
    <div className="portfolio-shell">
      <Navbar
        isCreative={isCreative}
        onTogglePortfolio={() => setIsCreative((prev) => !prev)}
      />

      <div className="book-scene">
        <div className={`book ${isCreative ? 'is-flipped' : ''}`}>

          {/* FRONT: Developer Portfolio */}
          <div className="book-face book-front">
            <main>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">

          <div className="availability">
            <span className="availability-dot"></span>
            SOFTWARE DEVELOPER
          </div>

          <h1>
            Building digital
            <br />
            experiences through
            <br />
            <span>code.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm Anggit. A software developer passionate about
            building mobile and web applications that solve
            real-world problems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore Projects
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="button-secondary">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/gitogit18"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/anggitosulistyo"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={19} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Developer Code Card */}
        <div className="hero-decoration">

          <div className="decoration-circle circle-one"></div>
          <div className="decoration-circle circle-two"></div>

          <div className="code-card">

            <div className="code-card-header">
              <span></span>
              <span></span>
              <span></span>
              <p>developer.ts</p>
            </div>

            <div className="code-content">
              <p>
                <span className="code-purple">const</span> developer = {'{'}
              </p>

              <p className="indent">
                name: <span className="code-green">'Anggit'</span>,
              </p>

              <p className="indent">
                role: <span className="code-green">'Software Developer'</span>,
              </p>

              <p className="indent">
                passion: <span className="code-green">'Building things'</span>,
              </p>

              <p className="indent">
                learning: <span className="code-green">true</span>,
              </p>

              <p>{'}'}</p>
            </div>

            <div className="code-card-footer">
              <span className="availability-dot"></span>
              Always learning, always building.
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <a href="#projects" className="scroll-indicator">
          <ArrowDown size={16} />
          SCROLL TO EXPLORE
        </a>

      </section>

      {/* Projects Showcase */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">SELECTED WORK</span>
            <h2>
              Things I've <span>built.</span>
            </h2>
            <p>
              A collection of experiments, ideas, and applications
              I've brought to life through code.
            </p>
          </div>

          <span className="project-count">04 PROJECTS</span>
        </div>

        <div className="project-grid">

          {/* JejakIn */}
          <article className="project-card project-jejakin" data-scroll-reveal>
            <div className="project-visual">
              <span className="project-number">01 / IOS DEVELOPMENT</span>
              <div className="project-art jejakin-art">
                <span className="art-orbit orbit-one"></span>
                <span className="art-orbit orbit-two"></span>
                <div className="art-phone">
                  <div className="phone-island"></div>
                  <span className="phone-label">DISCOVER</span>
                  <strong>Find your next journey.</strong>
                  <div className="phone-image">
                    <span>EXPLORE</span>
                  </div>
                  <div className="phone-lines"></div>
                  <div className="phone-lines short"></div>
                </div>
                <span className="art-decoration">J.</span>
              </div>
              <span className="project-category">MOBILE APPLICATION</span>
            </div>

            <div className="project-info">
              <div className="project-title-row">
                <h3>JejakIn</h3>
                <span className="project-index">01</span>
              </div>

              <p>
                A travel discovery application built with SwiftUI,
                designed to help people explore destinations and
                discover places worth visiting.
              </p>

              <div className="tech-stack">
                <span>Swift</span>
                <span>SwiftUI</span>
                <span>Xcode</span>
              </div>
              <a
                href="https://github.com/gitogit18/jejakin"
                target="_blank"
                rel="noreferrer"
                className="project-github"
              >
                <FaGithub size={16} />
                View Repository
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          {/* Focusly */}
          <article className="project-card project-focusly" data-scroll-reveal>
            <div className="project-visual">
              <span className="project-number">02 / CROSS-PLATFORM</span>
              <div className="project-art focusly-art">
                <div className="focusly-window">
                  <span className="focusly-label">FOCUS SESSION</span>
                  <strong>25:00</strong>
                  <span className="focusly-subtitle">Time to concentrate.</span>
                  <div className="focus-progress">
                    <span></span>
                  </div>
                  <div className="focus-play">▶</div>
                </div>
                <span className="focus-decoration">F.</span>
              </div>
              <span className="project-category">PRODUCTIVITY APPLICATION</span>
            </div>

            <div className="project-info">
              <div className="project-title-row">
                <h3>Focusly</h3>
                <span className="project-index">02</span>
              </div>

              <p>
                A personal study-session tracker featuring focus
                timers, custom subjects, session history, notes,
                and weekly productivity statistics.
              </p>

              <div className="tech-stack">
                <span>Flutter</span>
                <span>Dart</span>
                <span>Firebase</span>
              </div>

              <a
                href="https://github.com/gitogit18/study_tracker"
                target="_blank"
                rel="noreferrer"
                className="project-github"
              >
                <FaGithub size={16} />
                View Repository
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          {/* ARKana */}
          <article className="project-card project-arkana" data-scroll-reveal>
            <div className="project-visual">
              <span className="project-number">03 / AUGMENTED REALITY</span>
              <div className="project-art arkana-art">
                <div className="ar-frame">
                  <span className="ar-corner top-left"></span>
                  <span className="ar-corner top-right"></span>
                  <span className="ar-corner bottom-left"></span>
                  <span className="ar-corner bottom-right"></span>
                  <div className="ar-monument">
                    <div className="monument-roof"></div>
                    <div className="monument-body"></div>
                    <div className="monument-base"></div>
                  </div>
                  <span className="ar-caption">RATU BOKO · AR EXPERIENCE</span>
                </div>
                <span className="arkana-decoration">AR.</span>
              </div>
              <span className="project-category">INTERACTIVE EXPERIENCE</span>
            </div>

            <div className="project-info">
              <div className="project-title-row">
                <h3>ARKana</h3>
                <span className="project-index">03</span>
              </div>

              <p>
                An augmented reality application supporting
                historical tours at Keraton Ratu Boko through
                marker-based AR experiences and interactive
                historical content.
              </p>

              <div className="tech-stack">
                <span>Unity</span>
                <span>C#</span>
                <span>Vuforia</span>
              </div>

              <a
                href="https://github.com/gitogit18/BokoAR_project"
                target="_blank"
                rel="noreferrer"
                className="project-github"
              >
                <FaGithub size={16} />
                View Repository
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          {/* NextPosLite */}
          <article className="project-card project-nextpos" data-scroll-reveal>
            <div className="project-visual">
              <span className="project-number">04 / WEB DEVELOPMENT</span>
              <div className="project-art nextpos-art">
                <div className="pos-window">
                  <div className="pos-sidebar">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="pos-content">
                    <span className="pos-heading">Dashboard</span>
                    <div className="pos-metric">
                      <span></span>
                      <span></span>
                    </div>
                    <div className="pos-chart">
                      <i></i><i></i><i></i><i></i><i></i>
                    </div>
                    <div className="pos-table"></div>
                    <div className="pos-table"></div>
                  </div>
                </div>
                <span className="nextpos-decoration">N.</span>
              </div>
              <span className="project-category">WEB APPLICATION</span>
            </div>

            <div className="project-info">
              <div className="project-title-row">
                <h3>NextPosLite</h3>
                <span className="project-index">04</span>
              </div>

              <p>
                A lightweight web-based point-of-sale project
                built to explore modern frontend development
                and practical business application interfaces.
              </p>

              <div className="tech-stack">
                <span>React</span>
                <span>TypeScript</span>
                <span>Vite</span>
              </div>
              <a
                href="https://github.com/gitogit18/NextPosLite"
                target="_blank"
                rel="noreferrer"
                className="project-github"
              >
                <FaGithub size={16} />
                View Repository
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

        </div>

        <div className="projects-footer" data-scroll-reveal>
          <span>MORE IDEAS. MORE THINGS TO BUILD.</span>
          <a
            href="https://github.com/gitogit18"
            target="_blank"
            rel="noreferrer"
          >
            Explore my GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </section>


      {/* About & Developer Journey */}
      <section className="journey-section" id="about">

        <div className="journey-heading" data-scroll-reveal>
          <span className="section-eyebrow">BEHIND THE CODE</span>
          <h2>
            My journey as a <span>developer.</span>
          </h2>
          <p>
            Every experience, every experiment, and every project
            has shaped the developer I am becoming.
          </p>
        </div>

        <div className="journey-layout">

          {/* LEFT: PERSONAL INTRODUCTION */}
          <aside className="journey-intro">
            <div className="intro-sticky" data-scroll-reveal>
              <div className="intro-avatar">
                <span>A.</span>
              </div>

              <span className="intro-label">
                A LITTLE ABOUT ME
              </span>

              <h3>
                Hello, I'm <span>Anggit.</span>
              </h3>

              <p>
                An Informatics graduate with an interest in
                software development, particularly building
                applications that solve practical problems.
              </p>

              <p>
                I enjoy exploring different technologies,
                experimenting with ideas, and continuously
                improving how I approach software development.
              </p>

              <div className="intro-interests">
                <span>Mobile Development</span>
                <span>Software Engineering</span>
                <span>Creative Technology</span>
              </div>

              <a href="#contact" className="intro-contact">
                Let's connect <ArrowUpRight size={16} />
              </a>
            </div>
          </aside>

          {/* RIGHT: TIMELINE */}
          <div className="journey-timeline">

            {/* 01 */}
            <article className="timeline-item" data-scroll-reveal>
              <div className="timeline-marker">
                <span>01</span>
              </div>

              <div className="timeline-content">
                <span className="timeline-category">
                  ACADEMIC FOUNDATION
                </span>

                <h3>Building the fundamentals.</h3>

                <span className="timeline-organization">
                  Universitas Islam Indonesia · Informatics
                </span>

                <p>
                  My academic journey introduced me to programming,
                  algorithms, databases, software engineering,
                  and the fundamentals of building digital systems.
                </p>

                <div className="timeline-tags">
                  <span>Programming</span>
                  <span>Database</span>
                  <span>Software Engineering</span>
                </div>
              </div>
            </article>

            {/* 02 */}
            <article className="timeline-item" data-scroll-reveal>
              <div className="timeline-marker">
                <span>02</span>
              </div>

              <div className="timeline-content">
                <span className="timeline-category">
                  PRACTICAL EXPERIENCE
                </span>

                <h3>Learning beyond the classroom.</h3>

                <span className="timeline-organization">
                  Laboratory Assistant · UII
                </span>

                <p>
                  Assisted students in Fundamentals of Application
                  Development and Game Development. Supported
                  practical learning activities and guided students
                  through programming concepts and exercises.
                </p>

                <div className="timeline-highlight">
                  <strong>22 students</strong>
                  <span>Supervised during laboratory activities</span>
                </div>

                <div className="timeline-tags">
                  <span>Mentoring</span>
                  <span>Problem Solving</span>
                  <span>Game Development</span>
                </div>
              </div>

              <div className="timeline-content timeline-secondary">
                <span className="timeline-category">
                  DIGITAL COMMUNICATION
                </span>

                <h3>Combining technology and creativity.</h3>

                <span className="timeline-organization">
                  Student Staff · Digital Marketing & Communication
                </span>

                <p>
                  Contributed to digital communication and content
                  production for the Informatics Department,
                  collaborating with a student team to create
                  engaging digital content.
                </p>

                <div className="timeline-tags">
                  <span>Content Creation</span>
                  <span>Digital Marketing</span>
                  <span>Teamwork</span>
                </div>
              </div>
            </article>

            {/* 03 */}
            <article className="timeline-item" data-scroll-reveal>
              <div className="timeline-marker">
                <span>03</span>
              </div>

              <div className="timeline-content">
                <span className="timeline-category">
                  TECHNOLOGY EXPLORATION
                </span>

                <h3>Finding my direction in development.</h3>

                <span className="timeline-organization">
                  Exploring different development ecosystems
                </span>

                <p>
                  Experimented with native Android development,
                  cross-platform applications, iOS development,
                  and game development. Each technology introduced
                  new ways to approach software problems.
                </p>

                <div className="technology-list">
                  <div>
                    <span className="technology-dot blue"></span>
                    <strong>Android</strong>
                    <small>Kotlin · Android SDK</small>
                  </div>

                  <div>
                    <span className="technology-dot purple"></span>
                    <strong>Cross-platform</strong>
                    <small>Flutter · Dart</small>
                  </div>

                  <div>
                    <span className="technology-dot green"></span>
                    <strong>iOS</strong>
                    <small>Swift · SwiftUI</small>
                  </div>

                  <div>
                    <span className="technology-dot orange"></span>
                    <strong>Game & AR</strong>
                    <small>Unity · Vuforia</small>
                  </div>
                </div>
              </div>
            </article>

            {/* 04 */}
            <article className="timeline-item" data-scroll-reveal>
              <div className="timeline-marker">
                <span>04</span>
              </div>

              <div className="timeline-content">
                <span className="timeline-category">
                  PERSONAL PROJECTS
                </span>

                <h3>Turning ideas into applications.</h3>

                <span className="timeline-organization">
                  Independent Development
                </span>

                <p>
                  Started building personal projects to apply
                  what I've learned, understand development
                  workflows, and gain hands-on experience
                  with different technology stacks.
                </p>

                <div className="timeline-projects">
                  <a href="#projects">
                    <strong>JejakIn</strong>
                    <span>SwiftUI · Travel Application</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a href="#projects">
                    <strong>Focusly</strong>
                    <span>Flutter · Study Tracker</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a href="#projects">
                    <strong>ARKana</strong>
                    <span>Unity · Augmented Reality</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a href="#projects">
                    <strong>NextPosLite</strong>
                    <span>React · Web Application</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>

            {/* 05 */}
            <article className="timeline-item timeline-last" data-scroll-reveal>
              <div className="timeline-marker">
                <span>05</span>
              </div>

              <div className="timeline-content timeline-future">
                <span className="timeline-category">
                  WHAT'S NEXT
                </span>

                <h3>Still learning. Still building.</h3>

                <p>
                  Looking forward to contributing to real-world
                  software projects, collaborating with engineering
                  teams, and growing into a well-rounded
                  software developer.
                </p>

                <div className="future-indicator">
                  <span></span>
                  Open to new opportunities
                </div>
              </div>
            </article>

          </div>
        </div>

        {/* TECHNICAL SKILLS */}
        <div className="skills-section" id="skills">
          <div className="skills-heading" data-scroll-reveal>
            <span className="section-eyebrow">
              MY TOOLKIT
            </span>
            <h2>Technologies I <span>work with.</span></h2>
            <p>
              Tools and technologies I've explored through
              learning and hands-on projects.
            </p>
          </div>

          <div className="skills-grid">
            <div className="skill-card" data-scroll-reveal>
              <span className="skill-number">01</span>
              <h3>Mobile Development</h3>
              <div className="skill-tags">
                <span>Kotlin</span>
                <span>Android Studio</span>
                <span>Flutter</span>
                <span>Dart</span>
                <span>SwiftUI</span>
              </div>
            </div>

            <div className="skill-card" data-scroll-reveal>
              <span className="skill-number">02</span>
              <h3>Web Development</h3>
              <div className="skill-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>JavaScript</span>
                <span>HTML</span>
                <span>CSS</span>
              </div>
            </div>

            <div className="skill-card" data-scroll-reveal>
              <span className="skill-number">03</span>
              <h3>Backend & Database</h3>
              <div className="skill-tags">
                <span>Firebase</span>
                <span>REST API</span>
                <span>MySQL</span>
                <span>Laravel</span>
              </div>
            </div>

            <div className="skill-card" data-scroll-reveal>
              <span className="skill-number">04</span>
              <h3>Tools & Other Technologies</h3>
              <div className="skill-tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>Unity</span>
                <span>Vuforia</span>
                <span>Figma</span>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="contact-terminal" data-scroll-reveal>

          <div className="terminal-header">
            <div className="terminal-controls">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="terminal-title">
              anggit@portfolio:~
            </span>
            <span className="terminal-version">BASH</span>
          </div>

          <div className="terminal-body">
            <span className="terminal-command">
              anggit@portfolio:~$ ./contact.sh
            </span>

            <div className="contact-message">
              <span className="contact-eyebrow">
                05 / GET IN TOUCH
              </span>

              <h2>Have an idea?</h2>
              <h2 className="contact-highlight">
                Let's build something together.
              </h2>

              <p>
                I'm interested in software development
                opportunities, collaborations, and meaningful
                projects. Have something in mind? Let's talk.
              </p>

              <div className="contact-prompt">
                <span>→</span>
                <strong>Ready to connect?</strong>
                <span className="terminal-cursor">_</span>
              </div>

              <a
                href="mailto:anggitosulistyo@gmail.com"
                className="contact-cta"
              >
                <Mail size={18} />
                Let's Talk
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/gitogit18"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={17} />
                GitHub
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://www.linkedin.com/in/anggitosulistyo"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin size={17} />
                LinkedIn
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        <footer className="portfolio-footer" data-scroll-reveal>
          <a href="#home">anggit<span>.</span></a>
          <p>© 2026 ANGGIT. DESIGNED & BUILT WITH CURIOSITY.</p>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>
      </section>
            </main>
          </div>

          {/* BACK: Creative Portfolio */}
          <div className="book-face book-back">
            <CreativePortfolio
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default App
