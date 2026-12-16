import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";

const questions = [
  {
    question: "What is TrustLens building first?",
    answer:
      "TrustLens is building connected healthcare infrastructure and services for people, providers and institutions. The first institutional product direction is a records workflow that helps care teams organise authorised information and review it with context.",
  },
  {
    question: "Does TrustLens replace our hospital system?",
    answer:
      "No. The long-term direction is to connect with existing hospital, laboratory and imaging systems using appropriate integration standards, rather than asking providers to replace the tools they already use.",
  },
  {
    question: "Can TrustLens diagnose or recommend treatment?",
    answer:
      "The initial product scope is not autonomous diagnosis or treatment advice. Generated summaries and structured information are intended for qualified staff to review, with the original records available for verification.",
  },
  {
    question: "How is patient information handled?",
    answer:
      "TrustLens is being designed around authorised access, data minimisation, clear provenance and auditability. Any pilot would require agreed privacy, security, regulatory and institutional safeguards before real patient information is used.",
  },
];

export default function Home() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main>
        <section className="hero-section">
          <div className="hero-backdrop-shape shape-one" />
          <div className="hero-backdrop-shape shape-two" />
          <div className="container hero-layout">
            <div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-mark" /> Healthcare, connected</div>
              <h1>Connecting healthcare, from <em>systems to people.</em></h1>
              <p>
                TrustLens is a healthcare technology company connecting people,
                providers, laboratories and health systems through integrated
                digital services, secure data exchange and carefully applied AI.
              </p>
              <div className="hero-actions">
                <a className="button button-plum" href="#contact">Build with TrustLens <span aria-hidden="true">↗</span></a>
                <a className="button button-text" href="#platform">Explore our ecosystem <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-caption">
                <span className="caption-dot" />
                Healthcare technology with AI built into the system
              </div>
            </div>

            <div className="hero-art" aria-label="Illustration of connected care records">
              <div className="hero-art-halo" />
              <div className="hero-photo">
                <div className="hero-photo-wash" />
                <div className="hero-photo-label"><span>Care, connected</span><b>01 — 04</b></div>
              </div>
              <div className="hero-note note-record">
                <span className="note-icon note-lilac"><svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5M10 17h5" /></svg></span>
                <span><b>One patient record</b><small>History, labs, notes</small></span>
              </div>
              <div className="hero-note note-review">
                <span className="review-avatar">DR</span>
                <span><b>Clinician reviewed</b><small>People stay in control</small></span>
                <span className="review-check">✓</span>
              </div>
              <div className="hero-sticker"><span>Care is<br />connected</span><b>✳</b></div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>Built for healthcare</span>
            <div className="hero-bottom-line" />
            <span>Connecting systems, services and people</span>
          </div>
        </section>

        <section className="principles-section" aria-labelledby="principles-title">
          <div className="container">
            <div className="principles-heading">
              <span className="section-kicker">The TrustLens difference</span>
              <h2 id="principles-title">Healthcare works better<br />when systems work together.</h2>
              <p>We connect the technology, services and health information people and providers need into a more joined-up healthcare ecosystem.</p>
            </div>
            <div className="principle-grid">
              <article className="principle-card principle-mint">
                <span className="principle-index">01</span>
                <div className="principle-shape shape-petal" aria-hidden="true">✳</div>
                <strong>Clearer records</strong>
                <span>Bring authorised information together in a timeline that makes sense.</span>
              </article>
              <article className="principle-card principle-lilac">
                <span className="principle-index">02</span>
                <div className="principle-shape shape-loop" aria-hidden="true"><i /><i /></div>
                <strong>Connected systems</strong>
                <span>Work with the records and tools healthcare teams already rely on.</span>
              </article>
              <article className="principle-card principle-coral">
                <span className="principle-index">03</span>
                <div className="principle-shape shape-spark" aria-hidden="true">✦</div>
                <strong>People in control</strong>
                <span>Keep qualified professionals at the centre of review and action.</span>
              </article>
              <article className="principle-card principle-yellow">
                <span className="principle-index">04</span>
                <div className="principle-shape shape-orbit" aria-hidden="true"><i /><i /><i /></div>
                <strong>Traceable insight</strong>
                <span>Make it possible to return to the source behind every summary.</span>
              </article>
            </div>
          </div>
        </section>

        <section className="platform-section" id="platform">
          <div className="container">
            <div className="platform-heading">
              <div>
                <span className="section-kicker">Our healthcare ecosystem</span>
                <h2 id="platform-title">Connected systems.<br />More joined-up care.</h2>
              </div>
              <p>
                Our products connect health records, care providers, laboratories
                and digital services. AI is one part of that system, applied
                where it can support a defined and governed workflow.
              </p>
            </div>
            <div className="care-grid">
              <article className="care-card care-lab">
                <div className="care-card-top"><span className="care-icon">⌁</span><span className="care-arrow">↗</span></div>
                <div><small>01 / RECORDS</small><h3>Patient history</h3><p>Turn separate documents into an ordered, reviewable record.</p></div>
                <div className="mini-timeline" aria-hidden="true"><span /><span /><span /><span /></div>
              </article>
              <article className="care-card care-blue">
                <div className="care-card-top"><span className="care-icon">＋</span><span className="care-arrow">↗</span></div>
                <div><small>02 / LABORATORY</small><h3>Results &amp; reports</h3><p>Structure supported reports and keep the original close at hand.</p></div>
                <div className="mini-result" aria-hidden="true"><span>Report linked</span><b>✓</b></div>
              </article>
              <article className="care-card care-peach">
                <div className="care-card-top"><span className="care-icon">◎</span><span className="care-arrow">↗</span></div>
                <div><small>03 / WORKFLOW</small><h3>Clinical review</h3><p>Surface missing details for a professional to check and resolve.</p></div>
                <div className="mini-review" aria-hidden="true"><i /><span>Ready for review</span></div>
              </article>
              <article className="care-card care-green">
                <div className="care-card-top"><span className="care-icon">↔</span><span className="care-arrow">↗</span></div>
                <div><small>04 / INTEGRATION</small><h3>Connected systems</h3><p>Designed for standards-based exchange with existing tools.</p></div>
                <div className="standards" aria-hidden="true"><span>FHIR</span><span>HL7</span><span>DICOM</span></div>
              </article>
            </div>
            <div className="platform-footnote"><span>✳</span> An evolving platform vision, starting with a focused clinical use case.</div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="container how-layout">
            <div className="how-copy">
              <span className="section-kicker">Connected by design</span>
              <h2>Connect health information across the care journey.</h2>
              <p className="how-intro">TrustLens brings interoperable technology and carefully governed AI together to support the people and organisations working across healthcare.</p>
              <div className="how-steps">
                <article><span>01</span><div><h3>Bring approved records in</h3><p>Connect an agreed workflow to the documents and systems your team already uses.</p></div><b>+</b></article>
                <article><span>02</span><div><h3>Structure what matters</h3><p>Organise supported information and flag possible gaps for a qualified person.</p></div><b>+</b></article>
                <article><span>03</span><div><h3>Review with the source</h3><p>Keep source references close so teams can verify summaries before using them.</p></div><b>+</b></article>
              </div>
            </div>
            <div className="record-illustration">
              <div className="illustration-orbit" />
              <div className="illustration-caption"><span>THE CLINICAL VIEW</span><span>Illustrative preview</span></div>
              <div className="record-sheet">
                <div className="sheet-top"><span className="sheet-logo">t.</span><span>Patient overview</span><b>•••</b></div>
                <div className="sheet-person"><span className="person-avatar">AO</span><div><b>Patient record</b><small>Authorised care team</small></div><span className="sheet-status">In review</span></div>
                <div className="sheet-rule" />
                <div className="sheet-section-title"><b>Record timeline</b><span>View sources ↗</span></div>
                <div className="sheet-timeline">
                  <div><i className="timeline-dot dot-lilac" /><span><b>Clinical note</b><small>Visit summary · Source linked</small></span><time>Today</time></div>
                  <div><i className="timeline-dot dot-green" /><span><b>Laboratory report</b><small>Results · Ready for review</small></span><time>Jun 12</time></div>
                  <div><i className="timeline-dot dot-coral" /><span><b>Previous record</b><small>Imported document</small></span><time>May 28</time></div>
                </div>
                <div className="sheet-notice"><span>✓</span><div><b>Original records stay available</b><small>Review the source before acting on a summary.</small></div></div>
              </div>
              <div className="floating-label label-source"><span>↗</span> Source linked</div>
              <div className="floating-label label-person"><span>✳</span> Human review</div>
            </div>
          </div>
        </section>

        <section className="ease-section" id="safety">
          <div className="container">
            <div className="ease-heading">
              <div><span className="section-kicker">Trust is in the details</span><h2>Helpful by design.<br />Thoughtful by default.</h2></div>
              <p>Health information needs more than a clever interface. It needs careful boundaries, accountable workflows and a clear reason for every output.</p>
            </div>
            <div className="ease-grid">
              <article className="ease-card"><span className="ease-symbol symbol-clipboard">▤</span><div><h3>Clearer choices</h3><p>Bring the relevant record into view without asking teams to start over.</p></div></article>
              <article className="ease-card"><span className="ease-symbol symbol-clock">◷</span><div><h3>Fewer loose ends</h3><p>Help make missing and inconsistent documentation easier to spot.</p></div></article>
              <article className="ease-card"><span className="ease-symbol symbol-person">◉</span><div><h3>Human support</h3><p>Keep the professional reviewer responsible for interpretation and action.</p></div></article>
              <article className="ease-card"><span className="ease-symbol symbol-link">↗</span><div><h3>Less hunting</h3><p>Keep generated summaries connected to the records they describe.</p></div></article>
              <article className="ease-card"><span className="ease-symbol symbol-shield">⬡</span><div><h3>Safer boundaries</h3><p>Define intended use and oversight before expanding into higher-risk tasks.</p></div></article>
              <article className="ease-card"><span className="ease-symbol symbol-network">⌘</span><div><h3>One connected view</h3><p>Build around interoperability, not another isolated information silo.</p></div></article>
            </div>
            <div className="safety-note"><span>TrustLens is not an autonomous diagnostic tool.</span><a href="#faq">Read our product boundaries <b>↗</b></a></div>
          </div>
        </section>

        <section className="perspectives-section">
          <div className="container">
            <div className="perspectives-heading">
              <div><span className="section-kicker">Designed for the people in care</span><h2>Different roles.<br />One shared context.</h2></div>
              <p>A connected record can support better handoffs between the people and systems involved in care.</p>
            </div>
            <div className="perspective-grid">
              <article className="perspective-card">
                <div className="perspective-art art-clinician"><div className="portrait portrait-doctor" /><span className="art-shape art-shape-coral" /><span className="art-shape art-shape-purple" /><span className="art-label">CLINICAL TEAMS</span></div>
                <div className="perspective-body"><span>For care teams</span><h3>See the story behind the visit.</h3><p>Make authorised records easier to review, with source context close by.</p><a href="#contact">Explore the workflow <b>↗</b></a></div>
              </article>
              <article className="perspective-card">
                <div className="perspective-art art-lab"><div className="lab-graphic"><span>LAB</span><i /><i /><i /><b>↗</b></div><span className="art-shape art-shape-mint" /><span className="art-label">LAB &amp; DIAGNOSTICS</span></div>
                <div className="perspective-body"><span>For laboratories</span><h3>Help every result find its place.</h3><p>Connect report workflows to a clearer, more complete patient record.</p><a href="#contact">Explore integrations <b>↗</b></a></div>
              </article>
              <article className="perspective-card">
                <div className="perspective-art art-leadership"><div className="network-graphic"><span>Care</span><i /><i /><i /><i /></div><span className="art-shape art-shape-yellow" /><span className="art-label">HEALTHCARE LEADERS</span></div>
                <div className="perspective-body"><span>For institutions</span><h3>Build on the systems you have.</h3><p>Explore focused pilots designed around real operational needs.</p><a href="#contact">Start a conversation <b>↗</b></a></div>
              </article>
            </div>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-title"><span className="section-kicker">Good questions</span><h2>Clarity begins with asking.</h2><p>Learn how we think about clinical use, integrations and the responsibility that comes with health information.</p><a href="mailto:hello@trustlens.ai">Ask us something else <span>↗</span></a></div>
            <div className="faq-list">
              {questions.map((item, index) => (
                <details className="faq-item" key={item.question} open={index === 0}>
                  <summary><span>{item.question}</span><b aria-hidden="true">+</b></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="faq-decoration faq-decoration-one" />
          <div className="faq-decoration faq-decoration-two" />
        </section>

        <section className="insights-section" id="insights">
          <div className="container">
            <div className="insights-heading">
              <div><span className="section-kicker">Notes for better care</span><h2>Ideas worth bringing<br />into the room.</h2></div>
              <a href="mailto:hello@trustlens.ai">More from TrustLens <span>↗</span></a>
            </div>
            <div className="insights-grid">
              <article className="insight-card">
                <div className="insight-art insight-art-lilac"><div className="article-paper"><span>CARE RECORD</span><i /><i /><i /><b>01</b></div><div className="article-orb" /></div>
                <div className="insight-meta"><span>INTEROPERABILITY</span><span>5 MIN READ</span></div>
                <h3>Why connected records are the start—not the finish—of better care.</h3>
                <a href="#contact" aria-label="Discuss connected records">Explore this topic <span>↗</span></a>
              </article>
              <article className="insight-card">
                <div className="insight-art insight-art-green"><div className="source-stack"><span>Source</span><b>↗</b><i /><i /></div><div className="article-spark">✳</div></div>
                <div className="insight-meta"><span>CLINICAL AI</span><span>4 MIN READ</span></div>
                <h3>Trustworthy AI starts with knowing where an answer came from.</h3>
                <a href="#contact" aria-label="Discuss traceable AI">Explore this topic <span>↗</span></a>
              </article>
              <article className="insight-card">
                <div className="insight-art insight-art-peach"><div className="people-circles"><span>Care</span><i>01</i><i>02</i><i>03</i></div><div className="article-star">✦</div></div>
                <div className="insight-meta"><span>HEALTH SYSTEMS</span><span>6 MIN READ</span></div>
                <h3>Designing clinical workflows with the people who use them.</h3>
                <a href="#contact" aria-label="Discuss clinical workflows">Explore this topic <span>↗</span></a>
              </article>
            </div>
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="closing-contour" />
          <div className="closing-people" aria-hidden="true">
            <span className="people-dot p-one">A</span><span className="people-dot p-two">K</span>
            <span className="people-dot p-three">M</span><span className="people-dot p-four">D</span>
            <span className="people-dot p-five">T</span><span className="people-dot p-six">S</span>
            <span className="people-dot p-seven">N</span><span className="people-dot p-eight">E</span>
          </div>
          <div className="closing-copy">
            <span className="closing-kicker">For the people behind every record</span>
            <h2>Give good people<br />a clearer path to care.</h2>
            <p>We’re building with healthcare teams, not around them.</p>
            <a className="button button-lime" href="mailto:hello@trustlens.ai">Let&apos;s build together <span>↗</span></a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
