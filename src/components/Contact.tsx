import { ArrowUpRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import '../styles/contact.css'

function Contact() {
  return (
    <>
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

      </section>

      <footer className="portfolio-footer" data-scroll-reveal>
          <a href="#home">anggit<span>.</span></a>
          <p>© 2026 ANGGIT. DESIGNED & BUILT WITH CURIOSITY.</p>
          <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  )
}

export default Contact
