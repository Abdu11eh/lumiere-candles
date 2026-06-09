import './about.css';

function About() {
  return (
    <section id="about" className="lc-about">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10 text-center">

            <p className="lc-about-eyebrow">Our story</p>

            <h2 className="lc-about-heading">
              Made by hand.<br />
              <em>Made with love.</em>
            </h2>

            <div className="lc-divider"></div>

            <p className="lc-about-text">
              Every Lumière candle is hand-poured in small batches using 100% natural soy wax.
              No shortcuts, no machines — just slow, intentional craft and a deep love for the
              art of candlemaking. We believe a single flame can transform a room, a mood, a moment.
            </p>

            <div className="row lc-pillars mt-5">
              <div className="col-md-4">
                <div className="lc-pillar">
                  <p className="lc-pillar-title">Natural soy wax</p>
                  <p className="lc-pillar-text">Clean burning, longer lasting, and kinder to the earth.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="lc-pillar">
                  <p className="lc-pillar-title">Hand-poured</p>
                  <p className="lc-pillar-text">Every single candle is poured by hand with care and intention.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="lc-pillar">
                  <p className="lc-pillar-title">Made with love</p>
                  <p className="lc-pillar-text">Crafted in small batches so every candle gets the attention it deserves.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;