import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import '../styles/projects.css'

function Projects() {
  return (
      // Projects Showcase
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

          <span className="project-count">05 PROJECTS</span>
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

          {/* ApplyTrack */}
          <article className="project-card project-applytrack" data-scroll-reveal>
            <div className="project-visual">
              <span className="project-number">05 / IN PROGRESS</span>
              <div className="applytrack-art">
                <div className="applytrack-board">
                  <div className="applytrack-board-heading">
                    <span>APPLICATIONS</span>
                    <span className="applytrack-board-count">03</span>
                  </div>
                  <div className="applytrack-row">
                    <i className="applytrack-mark mark-applied" />
                    <span />
                    <b>APPLIED</b>
                  </div>
                  <div className="applytrack-row">
                    <i className="applytrack-mark mark-interview" />
                    <span />
                    <b>INTERVIEW</b>
                  </div>
                  <div className="applytrack-row">
                    <i className="applytrack-mark mark-saved" />
                    <span />
                    <b>SAVED</b>
                  </div>
                </div>
                <span className="applytrack-decoration">AT.</span>
              </div>
              <span className="project-category">JOB SEARCH ORGANIZER</span>
            </div>

            <div className="project-info">
              <div className="project-title-row">
                <h3>ApplyTrack</h3>
                <span className="project-status"><i /> In Progress</span>
              </div>

              <p>
                A job search companion for saving opportunities and keeping
                application details, updates, and interview stages organized
                in one place.
              </p>

              <div className="tech-stack">
                <span>Currently building</span>
              </div>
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


  )
}

export default Projects
