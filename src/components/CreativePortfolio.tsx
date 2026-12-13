
import '../styles/creative.css'

function CreativePortfolio() {
  return (
    <main className="creative-page">
      <div className="creative-container">

        <section className="creative-hero" data-scroll-reveal>
          <div className="creative-copy">
            <span className="creative-eyebrow">
              <span className="creative-status-dot" />
              A LITTLE SPACE FOR CURIOSITY
            </span>

            <h1>
              I make things
              <br />
              <span>with purpose</span>
              <br />
              and curiosity.
            </h1>

            <p className="creative-description">
              A collection of ideas, experiments, and digital
              experiences shaped by curiosity, creativity,
              and the joy of making things.
            </p>

            <div className="creative-meta">
              <span>DESIGN</span>
              <i />
              <span>TECHNOLOGY</span>
              <i />
              <span>EXPERIMENTS</span>
            </div>

            <a className="creative-explore" href="#creative-note">
              A little more about me
              <span>↘</span>
            </a>
          </div>

          <div className="creative-art" aria-label="Creative visual composition">
            <div className="creative-orbit creative-orbit-one" />
            <div className="creative-orbit creative-orbit-two" />

            <div className="creative-glass-card">
              <span className="glass-card-label">
                CURRENTLY EXPLORING
              </span>

              <div className="glass-card-symbol">✳</div>

              <h2>
                Stay curious.
                <br />
                Keep creating.
              </h2>

              <div className="glass-card-footer">
                <span>IDEAS IN PROGRESS</span>
                <span>NO. 001</span>
              </div>
            </div>

            <div className="creative-floating-note note-top">
              <span>✦</span> Think differently
            </div>

            <div className="creative-floating-note note-bottom">
              Made with curiosity.
            </div>

            <span className="creative-art-index">01 / 04</span>
          </div>
        </section>

        <section className="creative-work" id="creative-work">
          <div className="creative-work-heading">
            <div>
              <span className="creative-eyebrow">THE CREATIVE SIDE</span>
              <h2>Ideas in <span>progress.</span></h2>
              <p>
                A home for visual experiments, side projects, and the things
                I make beyond the day-to-day code.
              </p>
            </div>
            <span className="creative-work-count">01 — 03</span>
          </div>

          <div className="creative-work-grid">
            <article className="creative-work-card" data-scroll-reveal>
              <div className="creative-work-art work-art-one" aria-hidden="true">
                <span>01</span>
                <i />
                <i />
              </div>
              <div className="creative-work-info">
                <span>VISUAL DESIGN · YEAR</span>
                <h3>Project title goes here</h3>
                <p>Add a short note about the idea, your role, or what you learned.</p>
              </div>
            </article>

            <article className="creative-work-card" data-scroll-reveal>
              <div className="creative-work-art work-art-two" aria-hidden="true">
                <span>02</span>
                <i />
                <i />
              </div>
              <div className="creative-work-info">
                <span>EXPERIMENT · YEAR</span>
                <h3>Another project title</h3>
                <p>Replace this card with an experiment, artwork, or process study.</p>
              </div>
            </article>

            <article className="creative-work-card" data-scroll-reveal>
              <div className="creative-work-art work-art-three" aria-hidden="true">
                <span>03</span>
                <i />
                <i />
              </div>
              <div className="creative-work-info">
                <span>MAKING · YEAR</span>
                <h3>One more thing I made</h3>
                <p>Add an image, a few details, and a link when this work is ready.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="creative-note-section" id="creative-note" data-scroll-reveal>
          <span className="creative-eyebrow">A NOTE TO SELF</span>
          <p>Keep making things that make you curious.</p>
          <span className="creative-note-caption">Currently exploring: [add a topic, medium, or idea]</span>
        </section>

        <section className="creative-bottom">
          <span>MORE WORK TO COME</span>
          <span className="creative-bottom-line" />
          <span>YOGYAKARTA, INDONESIA</span>
        </section>
      </div>
    </main>
  )
}

export default CreativePortfolio
