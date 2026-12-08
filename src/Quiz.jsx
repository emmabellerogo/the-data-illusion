import { useState } from 'react'
import './Quiz.css'

const rounds = [
  {
    title: 'Can a pattern know a person?', theme: 'Identity & interpretation', concept: 'Correlation',
    setup: 'You are choosing a movie on a fictional streaming service called Frame. You liked two documentaries. Frame recommends another.',
    claim: '“People with ratings like yours often enjoyed this film.”',
    question: 'What can you reasonably conclude?',
    options: ['Frame understands who I am.', 'Frame found a useful pattern in ratings.', 'Frame has proved I will enjoy the film.'], correct: 1,
    feedback: ['That is a tempting leap: an accurate suggestion can feel like recognition. But matching ratings does not explain your reasons for watching.', 'Yes. Similar ratings can support a prediction, while leaving your reasons, mood, and identity unknown.', 'A pattern supports a prediction, not a guarantee about this particular viewing.'],
    reveal: 'You watched those documentaries for a class. Tonight, you want a comedy. The ratings were real; the meaning Frame assigned to them was incomplete.',
    takeaway: 'A person is more than a pattern. The humanities question is who gets to interpret your identity when a system sees only traces of your behavior.',
    ethical: 'What should Frame do when its prediction conflicts with your wishes?',
    choices: ['Let me change the recommendation.', 'Explain the recommendation and offer alternatives.', 'Keep the recommendation, but let me browse freely.'],
    responses: ['You prioritize agency: the person should be able to correct the profile.', 'You prioritize transparency and agency: an explanation makes the prediction open to challenge.', 'You prioritize freedom of choice: a suggestion should remain a suggestion.'],
  },
  {
    title: 'Whose taste becomes the default?', theme: 'Representation & voice', concept: 'Sampling bias',
    setup: 'Frame tests a new recommendation feature. Its report says that 80% of surveyed viewers like the suggestions. You are deciding whether that claim represents everyone.',
    claim: '“80% of viewers approve.”',
    question: 'What should you ask before trusting the headline?',
    options: ['Who was invited to the survey?', 'Can the percentage be made more precise?', 'Does the headline sound convincing?'], correct: 0,
    feedback: ['Yes. A precisely calculated percentage can still come from a group that leaves important voices out.', 'More decimal places would not fix an unrepresentative sample.', 'Persuasive wording does not tell us whether the respondents represent the people named in the claim.'],
    reveal: 'Only frequent documentary viewers received the survey. Among them, 80 of 100 approved. In a separate fictional group of comedy viewers, only 20 of 100 approved. The expanded group has 100 approvals out of 200: 50%. Neither group was randomly sampled, so even 50% is not an estimate for all subscribers.',
    takeaway: 'Collecting data is also choosing whose experience becomes visible. When a headline says “viewers,” omitted people can disappear behind an apparently neutral number.',
    ethical: 'What should Frame do with this finding?',
    choices: ['Publish the narrow finding with its limitations.', 'Seek a representative sample before making a broad claim.', 'Invite feedback from groups the survey missed.'],
    responses: ['You prioritize honest language: say who the number actually describes.', 'You prioritize responsible evidence: broader claims need an appropriate sampling method.', 'You prioritize inclusion: people should have a voice in systems that represent them.'],
  },
  {
    title: 'Who gets the final say?', theme: 'Agency & responsibility', concept: 'Prediction and its limits',
    setup: 'Frame predicts that you will watch more documentaries. It proposes hiding other genres from your home screen to simplify your choices.',
    claim: '“Our prediction is useful, so we should choose what you see.”',
    question: 'Does a useful prediction justify that decision by itself?',
    options: ['Yes. Predicting behavior settles what is best for me.', 'No. Prediction and permission are different questions.', 'Yes. A numerical decision carries no human values.'], correct: 1,
    feedback: ['Predicting what you might watch does not establish what you should be allowed to discover.', 'Yes. Evidence about behavior does not decide who should control a person’s choices.', 'Choosing what to optimize and what to hide reflects values, even when the process uses numbers.'],
    reveal: 'Frame rewards viewing time. Your goal tonight is different: discover something unfamiliar and then log off. A system can successfully optimize its own goal while failing yours.',
    takeaway: 'Statistical success and human benefit are not identical. People remain responsible for the goals they give a system and for the choices it limits.',
    ethical: 'Which safeguard would you put first?',
    choices: ['Keep every genre accessible.', 'Let viewers choose the recommendation goal.', 'Explain what the system optimizes.'],
    responses: ['You prioritize autonomy: prediction should not close off discovery.', 'You prioritize self-determination: the viewer helps define success.', 'You prioritize accountability: people should know whose goal the system serves.'],
  },
]

function SamplingLab() {
  const [expanded, setExpanded] = useState(false)
  return <div className="sampling-lab"><p className="eyebrow">TRY THE SAMPLE / INVENTED DATA</p><div className="sample-controls"><button type="button" aria-pressed={!expanded} onClick={() => setExpanded(false)}>Original group</button><button type="button" aria-pressed={expanded} onClick={() => setExpanded(true)}>Include omitted group</button></div><div className="result-bar" role="img" aria-label={`${expanded ? 50 : 80} percent approval in the selected fictional sample`}><span style={{ width: `${expanded ? 50 : 80}%` }} /></div><p aria-live="polite"><strong>{expanded ? '50%' : '80%'} approval</strong> · {expanded ? '100 of 200 respondents' : '80 of 100 respondents'}</p><p className="lab-note">{expanded ? 'A broader group changes the result. Representativeness still depends on how people were selected.' : 'All respondents in the original group are frequent documentary viewers.'}</p></div>
}

export default function Quiz() {
  const [started, setStarted] = useState(false)
  const [round, setRound] = useState(0)
  const [answers, setAnswers] = useState([null, null, null])
  const [revealed, setRevealed] = useState(false)
  const [values, setValues] = useState([null, null, null])
  const [finished, setFinished] = useState(false)
  const [reflection, setReflection] = useState('')
  const current = rounds[round]
  const answered = answers[round] !== null
  const complete = values[round] !== null
  const score = answers.filter((answer, index) => answer === rounds[index].correct).length
  function reset() {
    setStarted(false); setRound(0); setAnswers([null, null, null]); setValues([null, null, null]); setRevealed(false); setFinished(false); setReflection('')
  }
  function choose(index) {
    setAnswers(previous => previous.map((value, i) => i === round ? index : value))
  }
  function chooseValue(index) {
    setValues(previous => previous.map((value, i) => i === round ? index : value))
  }
  return <section className="quiz-shell" id="quiz" aria-labelledby="quiz-title">
    <div className="quiz-heading"><p className="eyebrow">THE FRAME EXPERIMENT / ABOUT 4 MINUTES</p><h2 id="quiz-title">You are more<br /><em>than your data.</em></h2><p>A quiz about interpretation, whose voices count, and who gets to decide. No calculations required.</p></div>
    {!started ? <div className="quiz-welcome"><span className="quiz-mark" aria-hidden="true">?</span><h3>A recommendation.<br />A claim. A choice.</h3><p>Step inside a fictional streaming service. In each round, make a judgment, uncover missing context, and choose what matters to you.</p><p>Evidence questions have explained answers. Ethical choices invite reflection and are not graded.</p><button className="quiz-primary" onClick={() => setStarted(true)}>Start the experience →</button><p className="privacy-note">Your answers stay in this page’s memory. Refreshing clears them.</p></div> : finished ? <div className="quiz-finish" aria-live="polite"><p className="eyebrow">YOUR REFLECTION / THREE ROUNDS COMPLETE</p><h3>The number was only<br /><em>the beginning.</em></h3><p>You identified {score} of 3 evidence principles on your first choices. This is a learning check, not a measure of your judgment as a person.</p><div className="journey">{rounds.map((item, index) => <div key={item.title}><span>0{index + 1} / {item.theme}</span><h4>{answers[index] === item.correct ? 'Evidence principle identified' : 'A new distinction to take away'}</h4><p>{item.takeaway}</p><p className="your-choice">Your priority: {item.choices[values[index]]}</p></div>)}</div><label htmlFor="personal-reflection">Finish this thought: “Before I trust a statistic, I will…”</label><textarea id="personal-reflection" value={reflection} maxLength={600} onChange={event => setReflection(event.target.value)} placeholder="Whose story will you look for?" rows={3} /><p className="privacy-note">Optional, ungraded, and not submitted. {reflection.length}/600 characters.</p><blockquote>A statistical prediction can inform a human decision. It cannot take responsibility for it.</blockquote><div className="quiz-actions"><button className="quiz-primary" onClick={reset}>Try again ↺</button><a href="#book-connection">Explore the book connection ↓</a></div></div> : <div className="quiz-panel">
      <div className="quiz-progress"><span>ROUND 0{round + 1} / 03</span><span>{current.theme}</span></div><progress max="3" value={round + (complete ? 1 : 0)} aria-label="Completed rounds" />
      <div className="round-content" key={round}><p className="eyebrow">{current.concept}</p><h3>{current.title}</h3><p>{current.setup}</p><blockquote>{current.claim}</blockquote>
      <fieldset disabled={answered}><legend>{current.question}</legend><div className="quiz-options">{current.options.map((option, index) => <button type="button" aria-pressed={answers[round] === index} className={answers[round] === index ? 'chosen' : ''} key={option} onClick={() => choose(index)}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div></fieldset>
      {answered && <div className="evidence-feedback" role="status"><p className="eyebrow">{answers[round] === current.correct ? 'A CAREFUL INTERPRETATION' : 'LOOK AGAIN AT THE CLAIM'}</p><p>{current.feedback[answers[round]]}</p>{!revealed && <button className="quiz-primary" onClick={() => setRevealed(true)}>Reveal the missing context ↓</button>}</div>}
      {revealed && <div className="context-reveal"><p className="eyebrow">WHAT THE NUMBERS LEFT OUT</p><p>{current.reveal}</p>{round === 1 && <SamplingLab />}<div className="theme-takeaway"><h4>The human question</h4><p>{current.takeaway}</p></div><fieldset><legend>{current.ethical}</legend><p className="ungraded">A values question. Choose your priority; there is no single scored answer.</p><div className="quiz-options">{current.choices.map((choice, index) => <button type="button" key={choice} className={values[round] === index ? 'chosen' : ''} aria-pressed={values[round] === index} onClick={() => chooseValue(index)}>{choice}</button>)}</div></fieldset>{complete && <p className="value-feedback" role="status">{current.responses[values[round]]}</p>}<button disabled={!complete} className="quiz-primary" onClick={() => { if (round === 2) setFinished(true); else { setRound(round + 1); setRevealed(false) } document.getElementById('quiz')?.scrollIntoView({ behavior: 'instant' }) }}>{round === 2 ? 'See my reflection →' : 'Continue to the next round →'}</button></div>}
      </div><button className="restart-link" onClick={reset}>Restart experience</button>
    </div>}
    <div className="book-connection" id="book-connection"><p className="eyebrow">FROM THE BOOK TO THE EXPERIENCE</p><h3>From Netflix to a question about being human.</h3><p>In Chapter 4 of <cite>Naked Statistics</cite>, Charles Wheelan uses Netflix recommendations to explain how correlation supports predictions. Frame is an original fictional adaptation of that starting point; its people, survey figures, and decisions are invented for this exhibit.</p><p>The exhibit extends that scientific idea into three humanities questions: whether predicting taste means understanding identity, whether missing data silences people, and whether a prediction grants authority over a person’s choices. These are this project’s interpretations, rather than claims that Wheelan makes every ethical argument presented here.</p><div className="concept-map"><p><strong>Correlation → identity</strong><br />Match ratings, then discover the reasons they hide.</p><p><strong>Sampling → representation</strong><br />Change who is counted and watch the headline change.</p><p><strong>Prediction → agency</strong><br />Separate the system’s goal from the viewer’s wishes.</p></div><p className="source-note">Source: Wheelan, C. (2013). <cite>Naked statistics: Stripping the dread from the data.</cite> W. W. Norton & Company. Chapter 4 is the main anchor; Chapters 7 and 12 support the broader attention to data quality and limits of inference. <a href="https://www.sweetstudy.com/files/chapter4wheelan-pdf" target="_blank" rel="noreferrer">Read the Chapter 4 excerpt ↗</a></p><details><summary>Five-minute presentation guide</summary><ol><li><strong>0:00–0:40:</strong> Introduce the central question and Wheelan’s Netflix example.</li><li><strong>0:40–3:40:</strong> Invite the class to choose answers across the three rounds. Reveal each missing context.</li><li><strong>3:40–4:30:</strong> Use the sample toggle to show how omitted voices change a headline.</li><li><strong>4:30–5:00:</strong> Conclude with the reflection: predictions inform decisions, while people remain responsible.</li></ol></details><details><summary>Creation & AI disclosure</summary><p>This website was developed with AI assistance for coding, layout, and draft wording. All Frame scenarios and numerical examples are illustrative. The presenter should review the wording against their own reading, personalize the reflection, and follow the course’s AI disclosure requirements.</p></details></div>
  </section>
}
