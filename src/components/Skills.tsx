import '../styles/skills.css'

function Skills() {
  return (
    <section className="skills-section" id="skills">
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
    </section>


  )
}

export default Skills
