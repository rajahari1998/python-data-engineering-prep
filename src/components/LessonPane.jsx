import React, { useState } from 'react'
import { CheckCircle2, Clock, Lightbulb, Play, Sparkles } from 'lucide-react'

function CodeCard({ title, code, onLoadCode }) {
  return (
    <div className="code-block-wrap">
      <div className="code-block-header">
        <span>{title}</span>
        <button className="mini-btn" onClick={() => onLoadCode(code)}>
          <Play size={11} />
          Load in Playground
        </button>
      </div>
      <pre className="code-block-pre">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default function LessonPane({
  topic,
  selectedView,
  onSelectView,
  studyMode,
  focusReader,
  onLoadCode,
}) {
  const [showHint, setShowHint] = useState(false)
  const [solutionTab, setSolutionTab] = useState('optimized')

  const activeQuestion = topic.questions?.find((q) => q.id === selectedView) || null

  return (
    <main className={`lesson-pane ${focusReader ? 'focus-reader' : ''}`}>
      <div className="topic-hero">
        <div className="topic-hero-meta">
          <span>Topic {topic.number}</span>
          <span>·</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            {topic.status === 'completed' ? (
              <>
                <CheckCircle2 size={13} color="var(--success)" /> Completed
              </>
            ) : topic.status === 'in_progress' ? (
              <>
                <Clock size={13} color="var(--accent)" /> In Progress ({topic.solvedCount}/
                {topic.targetCount} Questions)
              </>
            ) : (
              'Upcoming Curriculum Module'
            )}
          </span>
          <span>·</span>
          <span>{studyMode === 'beginner' ? 'Beginner Mode' : 'DE Interview Mode'}</span>
        </div>
        <h1>{topic.title}</h1>
      </div>

      <div className="section-tabs">
        <button
          className={`section-tab ${selectedView === 'overview' ? 'active' : ''}`}
          onClick={() => onSelectView('overview')}
        >
          1. Concept & Subtopics
        </button>
        {topic.syntax && (
          <button
            className={`section-tab ${selectedView === 'syntax' ? 'active' : ''}`}
            onClick={() => onSelectView('syntax')}
          >
            2. Syntax & DE Examples
          </button>
        )}
        {topic.questions?.map((q) => (
          <button
            key={q.id}
            className={`section-tab ${selectedView === q.id ? 'active' : ''}`}
            onClick={() => {
              setShowHint(false)
              onSelectView(q.id)
            }}
          >
            Q{q.number} {q.pending ? '(Next)' : ''}
          </button>
        ))}
      </div>

      {selectedView === 'overview' && (
        <>
          {topic.intro ? (
            <>
              <div className="card">
                <h3>What Is It & Purpose</h3>
                <p style={{ lineHeight: 1.6 }}>{topic.intro.whatIsIt}</p>
                <p style={{ lineHeight: 1.6, marginBottom: 0 }}>
                  <strong>Purpose:</strong> {topic.intro.purpose}
                </p>
              </div>

              <div className="card">
                <h3>How Data Engineers Use It Daily</h3>
                <ul style={{ lineHeight: 1.65, paddingLeft: '20px', marginBottom: 0 }}>
                  {topic.intro.deUsage.map((item) => (
                    <li key={item.title} style={{ marginBottom: '6px' }}>
                      <strong>{item.title}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="callout">
              This topic is scheduled in the flexible roadmap. We follow strict zero-forward-leakage,
              so examples and practice questions unlock after completing earlier topics in chat!
            </div>
          )}

          <div className="card">
            <h3>Subtopics & Sub-Subtopics Breakdown</h3>
            <div className="roadmap-grid">
              {topic.subtopics.map((sub) => (
                <div key={sub.title} className="subtopic-pill">
                  <div style={{ fontWeight: 600, marginBottom: '4px' }}>{sub.title}</div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '16px',
                      color: 'var(--text-muted)',
                      fontSize: '11.5px',
                      lineHeight: 1.5,
                    }}
                  >
                    {sub.items.map((subItem) => (
                      <li key={subItem}>{subItem}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {selectedView === 'syntax' && topic.syntax && (
        <>
          <div className="card">
            <h3>Core Syntax</h3>
            {topic.syntax.map((block) => (
              <div key={block.heading} style={{ marginBottom: '14px' }}>
                <h4 style={{ marginBottom: '6px' }}>{block.heading}</h4>
                {block.note && (
                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginTop: 0 }}>
                    {block.note}
                  </p>
                )}
                <CodeCard title={block.heading} code={block.code} onLoadCode={onLoadCode} />
              </div>
            ))}
          </div>

          <div className="card">
            <h3>Data Engineering Examples</h3>
            {topic.examples.map((ex) => (
              <div key={ex.title} style={{ marginBottom: '14px' }}>
                <h4 style={{ marginBottom: '6px' }}>{ex.title}</h4>
                <CodeCard title="Example Code" code={ex.code} onLoadCode={onLoadCode} />
              </div>
            ))}
          </div>
        </>
      )}

      {activeQuestion && (
        <div className="card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              marginBottom: '10px',
            }}
          >
            <h2 style={{ margin: 0, fontSize: '18px' }}>
              Q{activeQuestion.number}: {activeQuestion.title}
            </h2>
            <span className={`diff-pill ${activeQuestion.difficulty}`}>
              {activeQuestion.difficulty}
            </span>
          </div>

          <p style={{ lineHeight: 1.65, whiteSpace: 'pre-line' }}>{activeQuestion.prompt}</p>

          {activeQuestion.sampleInput && (
            <div style={{ marginBottom: '12px' }}>
              <strong style={{ fontSize: '13px' }}>Sample Input</strong>
              <pre className="output-console" style={{ marginTop: '4px' }}>
                {activeQuestion.sampleInput}
              </pre>
            </div>
          )}

          {activeQuestion.expectedOutput && (
            <div style={{ marginBottom: '12px' }}>
              <strong style={{ fontSize: '13px' }}>Expected Output</strong>
              <pre className="output-console" style={{ marginTop: '4px' }}>
                {activeQuestion.expectedOutput}
              </pre>
            </div>
          )}

          {activeQuestion.constraints && (
            <div style={{ marginBottom: '12px' }}>
              <strong style={{ fontSize: '13px' }}>Constraints</strong>
              <ul style={{ marginTop: '6px', paddingLeft: '20px', fontSize: '13.5px', lineHeight: 1.55 }}>
                {activeQuestion.constraints.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {activeQuestion.starterCode && (
            <div style={{ marginBottom: '14px' }}>
              <button className="mini-btn" onClick={() => onLoadCode(activeQuestion.starterCode)}>
                <Play size={12} />
                Load Starter Into Playground
              </button>
            </div>
          )}

          {studyMode === 'beginner' && activeQuestion.beginnerHint && (
            <div style={{ marginBottom: '14px' }}>
              <button className="icon-btn" onClick={() => setShowHint((s) => !s)}>
                <Lightbulb size={14} />
                {showHint ? 'Hide Beginner Hint' : 'Show Beginner Hint'}
              </button>
              {showHint && <div className="callout">{activeQuestion.beginnerHint}</div>}
            </div>
          )}

          {studyMode === 'interview' && activeQuestion.interviewFocus && (
            <div className="callout warn">
              <strong>DE Interview Focus:</strong> {activeQuestion.interviewFocus}
            </div>
          )}

          {activeQuestion.pending ? (
            <div className="callout success">
              <strong>Up Next!</strong> Solve this question in the playground on the right and share
              your code in chat to review, optimize, and unlock the next problem.
            </div>
          ) : (
            <>
              <div className="section-tabs" style={{ marginTop: '14px' }}>
                {activeQuestion.userCode && (
                  <button
                    className={`section-tab ${solutionTab === 'yours' ? 'active' : ''}`}
                    onClick={() => setSolutionTab('yours')}
                  >
                    Your Submitted Code
                  </button>
                )}
                <button
                  className={`section-tab ${solutionTab === 'optimized' ? 'active' : ''}`}
                  onClick={() => setSolutionTab('optimized')}
                >
                  <Sparkles size={12} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
                  Optimized Solution
                </button>
              </div>

              {solutionTab === 'yours' && activeQuestion.userCode ? (
                <CodeCard
                  title="Your Code"
                  code={activeQuestion.userCode}
                  onLoadCode={onLoadCode}
                />
              ) : (
                <CodeCard
                  title="Optimized Solution"
                  code={activeQuestion.optimizedCode}
                  onLoadCode={onLoadCode}
                />
              )}

              <div className="callout success">
                <strong>Review & Key Takeaway:</strong> {activeQuestion.explanation}
              </div>
            </>
          )}
        </div>
      )}
    </main>
  )
}
