import './App.css'

const experiments = [
  { number: '01', id: 'patterns', topic: 'CORRELATION', title: 'Does the algorithm know you?', description: 'A movie recommendation feels personal. But does finding a pattern mean understanding a person?', question: 'Where does prediction end and understanding begin?', label: 'The illusion of understanding', visual: 'pattern' },
  { number: '02', id: 'sampling', topic: 'SAMPLING', title: 'Who gets counted?', description: 'A survey tells a convincing story about what students want. Look closer at whose voices are missing.', question: 'Who gets to speak for everyone?', label: 'The illusion of representation', visual: 'sample' },
  { number: '03', id: 'prediction', topic: 'REGRESSION', title: 'Would you trust the prediction?', description: 'Two scholarship applicants. One statistical ranking. Human circumstances that a score cannot capture.', question: 'Should a prediction decide someone’s future?', label: 'The illusion of certainty', visual: 'prediction' },
]

function Illustration({ type }) {
  return <div className={`illustration ${type}`} aria-hidden="true">
    {Array.from({ length: type === 'sample' ? 35 : 15 }, (_, i) => <span key={i} style={{ '--i': i }} />)}
    <div className="visual-caption">{type === 'pattern' ? 'A PATTERN ≠ A PERSON' : type === 'sample' ? 'A SAMPLE ≠ EVERYONE' : 'A SCORE ≠ A STORY'}</div>
  </div>
}

function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="#">THE DATA ILLUSION<span>AN INTERACTIVE EXHIBIT</span></a>
      <nav aria-label="Main navigation"><a href="#experiments">The experiments</a><a href="#about">The idea</a><a href="#reflection">Reflect <span aria-hidden="true">↗</span></a></nav>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> SCIENCE × HUMANITIES</p>
          <h1 id="hero-title">The numbers<br />are right.<br /><em>But are you?</em></h1>
          <p className="intro">Three experiments. Three decisions. One question: how much of the truth can data really tell us?</p>
          <a className="primary-link" href="#experiments">Explore the exhibit <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-label">FIG. 01 / A MATTER OF PERSPECTIVE</div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="art-number">99<span>%</span></div><div className="art-note">of what story?</div><div className="art-bottom">PRECISION DOES NOT GUARANTEE THE WHOLE PICTURE.</div></div>
        <div className="hero-footer"><span>INSPIRED BY CHARLES WHEELAN’S <i>NAKED STATISTICS</i></span><span>QUESTION THE STORY BEHIND THE STATISTIC.</span></div>
      </section>
      <section id="experiments" className="experiments" aria-labelledby="experiments-title">
        <div className="section-heading"><p className="eyebrow">THE EXHIBIT / 01—03</p><h2 id="experiments-title">A little evidence.<br /><em>A different perspective.</em></h2><p>Each experience starts with a familiar decision, then asks you to look beyond the numbers.</p></div>
        <div className="experiment-grid">{experiments.map(experiment => <a className="experiment-card" href={`#${experiment.id}`} key={experiment.id}><div className="card-meta"><span>EXPERIMENT {experiment.number}</span><span aria-hidden="true">↗</span></div><Illustration type={experiment.visual} /><div className="card-body"><p className="eyebrow">{experiment.topic}</p><h3>{experiment.title}</h3><p>{experiment.description}</p><span className="card-link">Explore the question <span aria-hidden="true">→</span></span></div></a>)}</div>
      </section>
      <section className="about" id="about"><p className="eyebrow">THE IDEA BEHIND THE EXHIBIT</p><div><h2>Data can inform us.<br /><em>Interpretation is human.</em></h2><p>Statistics help us find patterns in a complicated world. But collecting data, choosing a model, and deciding what a result means all involve human judgment.</p><p>Inspired by Charles Wheelan’s <cite>Naked Statistics</cite>, this project explores the distance between a numerical result and the story we tell about it. The central concern is responsibility: what happens when we let a number stand in for a person, a community, or a future?</p><p className="editorial-note">The upcoming interactive scenarios will use fictional people and illustrative data.</p></div></section>
      <section className="question-sections" aria-label="Experiment introductions">{experiments.map(experiment => <article id={experiment.id} className="question-section" key={experiment.id}><span className="section-number">{experiment.number}</span><div><p className="eyebrow">{experiment.label}</p><h2>{experiment.title}</h2><p>{experiment.description}</p><blockquote>{experiment.question}</blockquote><p className="coming-next">Interactive experience coming next.</p></div><a href="#experiments" aria-label="Return to the experiments">↑</a></article>)}</section>
      <section id="reflection" className="reflection"><p className="eyebrow">TAKE THE QUESTION WITH YOU</p><h2>Before you trust a number,<br /><em>ask what it leaves out.</em></h2><div className="reflection-prompts"><p><span>01</span>Who collected the data?</p><p><span>02</span>Whose story is missing?</p><p><span>03</span>Who lives with the decision?</p></div><a href="#" className="text-link">Back to the beginning ↑</a></section>
    </main>
    <footer className="site-footer"><span>THE DATA ILLUSION</span><span>A science & humanities project by Emma Rogoveanu</span><span>Inspired by <cite>Naked Statistics</cite></span></footer>
  </>
}
export default App
