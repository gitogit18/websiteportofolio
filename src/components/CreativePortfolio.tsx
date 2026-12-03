
import '../styles/creative.css'

function CreativePortfolio() {
  return (
    <main className="creative-page">
      <div className="creative-container">

        <section className="creative-hero">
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

        <section className="creative-bottom" id="creative-note">
          <span>SCROLL TO EXPLORE</span>
          <span className="creative-bottom-line" />
          <span>YOGYAKARTA, INDONESIA</span>
        </section>
      </div>
    </main>
  )
}

export default CreativePortfolio
