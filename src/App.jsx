import './App.css'
import Quiz from './Quiz'

const experiments = [
  { number: '01', id: 'quiz', topic: 'CORRELATION → IDENTITY', title: 'Can a pattern know a person?', description: 'A recommendation feels personal. Uncover the reasons a viewing history cannot reveal.', visual: 'pattern' },
  { number: '02', id: 'quiz', topic: 'SAMPLING → REPRESENTATION', title: 'Whose taste becomes the default?', description: 'Change who gets counted and discover whose voices disappear behind a headline.', visual: 'sample' },
  { number: '03', id: 'quiz', topic: 'PREDICTION → AGENCY', title: 'Who gets the final say?', description: 'A streaming service predicts your taste. Does that give it permission to limit your choices?', visual: 'prediction' },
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
      <nav aria-label="Main navigation"><a href="#quiz">Take the quiz</a><a href="#about">The idea</a><a href="#reflection">Reflect <span aria-hidden="true">↗</span></a></nav>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> SCIENCE × HUMANITIES</p>
          <h1 id="hero-title">The numbers<br />are right.<br /><em>But are you?</em></h1>
          <p className="intro">One streaming service. Three decisions. How much of you can a statistical pattern really know?</p>
          <a className="primary-link" href="#quiz">Start the interactive quiz <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-label">FIG. 01 / A MATTER OF PERSPECTIVE</div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="art-number">99<span>%</span></div><div className="art-note">of what story?</div><div className="art-bottom">PRECISION DOES NOT GUARANTEE THE WHOLE PICTURE.</div></div>
        <div className="hero-footer"><span>INSPIRED BY CHARLES WHEELAN’S <i>NAKED STATISTICS</i></span><span>QUESTION THE STORY BEHIND THE STATISTIC.</span></div>
      </section>
      <section id="experiments" className="experiments" aria-labelledby="experiments-title">
        <div className="section-heading"><p className="eyebrow">THE EXHIBIT / 01—03</p><h2 id="experiments-title">A little evidence.<br /><em>A different perspective.</em></h2><p>One connected story, inspired by Wheelan’s Netflix example. Make a choice, reveal the missing context, and reconsider.</p></div>
        <div className="experiment-grid">{experiments.map(experiment => <a className="experiment-card" href={`#${experiment.id}`} key={experiment.number}><div className="card-meta"><span>EXPERIMENT {experiment.number}</span><span aria-hidden="true">↗</span></div><Illustration type={experiment.visual} /><div className="card-body"><p className="eyebrow">{experiment.topic}</p><h3>{experiment.title}</h3><p>{experiment.description}</p><span className="card-link">Enter the experience <span aria-hidden="true">→</span></span></div></a>)}</div>
      </section>
      <section className="about" id="about"><p className="eyebrow">THE IDEA BEHIND THE EXHIBIT</p><div><h2>Data can inform us.<br /><em>Interpretation is human.</em></h2><p>Statistics help us find patterns in a complicated world. But collecting data, choosing a model, and deciding what a result means all involve human judgment.</p><p>Inspired by Charles Wheelan’s <cite>Naked Statistics</cite>, this project explores the distance between a numerical result and the story we tell about it. The central concern is responsibility: what happens when we let a number stand in for a person, a community, or a future?</p><p className="editorial-note">All Frame scenarios and survey figures are invented. The main experience is designed for a short classroom presentation.</p></div></section>
      <Quiz />
      <section id="reflection" className="reflection"><p className="eyebrow">TAKE THE QUESTION WITH YOU</p><h2>Before you trust a number,<br /><em>ask what it leaves out.</em></h2><div className="reflection-prompts"><p><span>01</span>Who collected the data?</p><p><span>02</span>Whose story is missing?</p><p><span>03</span>Who lives with the decision?</p></div><a href="#" className="text-link">Back to the beginning ↑</a></section>
    </main>
    <footer className="site-footer"><span>THE DATA ILLUSION</span><span>A science & humanities project by Emma Rogoveanu</span><span>Inspired by <cite>Naked Statistics</cite></span></footer>
  </>
}
export default App
