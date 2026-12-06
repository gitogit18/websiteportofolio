import { ArrowUpRight } from 'lucide-react'
import '../styles/about.css'

function About() {
  return (
    // About & Developer Journey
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

      </section>
  )
}

export default About
