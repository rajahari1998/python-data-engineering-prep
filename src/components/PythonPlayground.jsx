import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Terminal,
  Zap,
} from 'lucide-react'
import { runPythonDirect, tracePythonSteps } from '../utils/pyodideRunner'

export default function PythonPlayground({ code, onChangeCode, onResetCode }) {
  const [activeTab, setActiveTab] = useState('steps') // 'steps' | 'output'
  const [pyStatus, setPyStatus] = useState('Idle (loads on first run)')
  const [isRunning, setIsRunning] = useState(false)

  // Direct output state
  const [directResult, setDirectResult] = useState(null)

  // Step trace state
  const [traceResult, setTraceResult] = useState(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playSpeedMs, setPlaySpeedMs] = useState(650)

  // Vertical split between editor and output panel (percentage of playground body)
  const [editorHeightPct, setEditorHeightPct] = useState(46)
  const [isResizing, setIsResizing] = useState(false)
  const bodyRef = useRef(null)
  const gutterRef = useRef(null)
  const textareaRef = useRef(null)

  const lines = useMemo(() => code.split('\n'), [code])
  const steps = traceResult?.steps || []
  const currentStep = steps[stepIndex] || null
  const prevStep = stepIndex > 0 ? steps[stepIndex - 1] : null

  const activeHighlightLine =
    activeTab === 'steps' && currentStep ? currentStep.line : null

  // Auto-play timer for step-by-step visualizer
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false)
      return
    }
    const timer = setTimeout(() => {
      setStepIndex((i) => Math.min(i + 1, steps.length - 1))
    }, playSpeedMs)
    return () => clearTimeout(timer)
  }, [isPlaying, stepIndex, steps.length, playSpeedMs])

  // Stop playback when code changes
  useEffect(() => {
    setIsPlaying(false)
  }, [code])

  useEffect(() => {
    if (!isResizing) return
    const handleMouseMove = (e) => {
      if (!bodyRef.current) return
      const rect = bodyRef.current.getBoundingClientRect()
      const nextPct = ((e.clientY - rect.top) / rect.height) * 100
      setEditorHeightPct(Math.min(78, Math.max(22, nextPct)))
    }
    const handleMouseUp = () => setIsResizing(false)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing])

  const handleScrollSync = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = e.target
      const start = el.selectionStart
      const end = el.selectionEnd
      const next = code.slice(0, start) + '    ' + code.slice(end)
      onChangeCode(next)
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4
      })
    }
  }

  const handleRunStepByStep = async () => {
    setIsRunning(true)
    setIsPlaying(false)
    setActiveTab('steps')
    try {
      const res = await tracePythonSteps(code, setPyStatus)
      setTraceResult(res)
      setDirectResult({
        output: res.output,
        error: res.error,
        durationMs: res.durationMs,
      })
      setStepIndex(0)
      setPyStatus('Python 3 Ready')
    } catch (err) {
      setTraceResult({ steps: [], output: '', error: String(err), truncated: false })
      setPyStatus('Error loading Python')
    } finally {
      setIsRunning(false)
    }
  }

  const handleRunFinal = async () => {
    setIsRunning(true)
    setIsPlaying(false)
    setActiveTab('output')
    try {
      const res = await runPythonDirect(code, setPyStatus)
      setDirectResult(res)
      setPyStatus('Python 3 Ready')
    } catch (err) {
      setDirectResult({ output: '', error: String(err), durationMs: 0 })
      setPyStatus('Error loading Python')
    } finally {
      setIsRunning(false)
    }
  }

  const handleReset = () => {
    setIsPlaying(false)
    setTraceResult(null)
    setDirectResult(null)
    setStepIndex(0)
    onResetCode()
  }

  const varEntries = currentStep ? Object.entries(currentStep.vars || {}) : []

  return (
    <section className="playground-pane" aria-label="In-Browser Python Playground">
      <div className="playground-toolbar">
        <div className="playground-actions">
          <button
            className="primary-btn"
            onClick={handleRunStepByStep}
            disabled={isRunning}
            title="Execute with line-by-line variable tracer"
          >
            <Zap size={14} />
            {isRunning && activeTab === 'steps' ? 'Running...' : 'Run Step-by-Step'}
          </button>
          <button
            className="icon-btn"
            onClick={handleRunFinal}
            disabled={isRunning}
            title="Execute script and show final output"
          >
            <Terminal size={14} />
            Final Output
          </button>
          <button className="icon-btn" onClick={handleReset} title="Reset code to snippet">
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
        <span style={{ fontSize: '11.5px', color: 'var(--text-subtle)' }}>{pyStatus}</span>
      </div>

      <div className="playground-body" ref={bodyRef}>
        <div className="editor-shell" style={{ height: `${editorHeightPct}%` }}>
          <div className="line-gutter" ref={gutterRef} aria-hidden="true">
            {lines.map((_, idx) => {
              const lineNum = idx + 1
              return (
                <div
                  key={lineNum}
                  className={`gutter-num ${activeHighlightLine === lineNum ? 'active-line' : ''}`}
                >
                  {lineNum}
                </div>
              )
            })}
          </div>
          <textarea
            ref={textareaRef}
            className="code-textarea"
            value={code}
            onChange={(e) => onChangeCode(e.target.value)}
            onScroll={handleScrollSync}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            aria-label="Python code editor"
          />
        </div>

        <div
          className={`vertical-resizer ${isResizing ? 'dragging' : ''}`}
          onMouseDown={() => setIsResizing(true)}
          role="separator"
          aria-orientation="horizontal"
          aria-label="Resize code editor and output panel height"
        />

        <div className="runner-panel">
        <div className="runner-tabs">
          <div className="tab-group">
            <button
              className={`tab-btn ${activeTab === 'steps' ? 'active' : ''}`}
              onClick={() => setActiveTab('steps')}
            >
              Step-by-Step Visualizer {steps.length > 0 ? `(${stepIndex + 1}/${steps.length})` : ''}
            </button>
            <button
              className={`tab-btn ${activeTab === 'output' ? 'active' : ''}`}
              onClick={() => setActiveTab('output')}
            >
              Final Output
            </button>
          </div>
          {directResult?.durationMs !== undefined && (
            <span style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>
              {directResult.durationMs} ms
            </span>
          )}
        </div>

        <div className="runner-body">
          {activeTab === 'steps' ? (
            <>
              {!traceResult ? (
                <div className="callout">
                  Click <strong>Run Step-by-Step</strong> to trace Python execution line-by-line in
                  your browser and inspect variables and output at every step.
                </div>
              ) : (
                <>
                  {steps.length > 0 && (
                    <>
                      <div className="step-controls">
                        <button
                          className="mini-btn"
                          onClick={() => {
                            setIsPlaying(false)
                            setStepIndex(0)
                          }}
                          disabled={stepIndex === 0}
                          title="First step"
                        >
                          <SkipBack size={13} />
                        </button>
                        <button
                          className="mini-btn"
                          onClick={() => {
                            setIsPlaying(false)
                            setStepIndex((i) => Math.max(0, i - 1))
                          }}
                          disabled={stepIndex === 0}
                          title="Previous step"
                        >
                          <ChevronLeft size={13} />
                          Prev
                        </button>
                        <button
                          className="mini-btn"
                          onClick={() => {
                            if (stepIndex >= steps.length - 1) setStepIndex(0)
                            setIsPlaying((p) => !p)
                          }}
                          title="Auto-play steps"
                        >
                          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                          {isPlaying ? 'Pause' : 'Play'}
                        </button>
                        <button
                          className="mini-btn"
                          onClick={() => {
                            setIsPlaying(false)
                            setStepIndex((i) => Math.min(steps.length - 1, i + 1))
                          }}
                          disabled={stepIndex >= steps.length - 1}
                          title="Next step"
                        >
                          Next
                          <ChevronRight size={13} />
                        </button>
                        <button
                          className="mini-btn"
                          onClick={() => {
                            setIsPlaying(false)
                            setStepIndex(steps.length - 1)
                          }}
                          disabled={stepIndex >= steps.length - 1}
                          title="Last step"
                        >
                          <SkipForward size={13} />
                        </button>
                        <input
                          type="range"
                          className="step-slider"
                          min={0}
                          max={steps.length - 1}
                          value={stepIndex}
                          onChange={(e) => {
                            setIsPlaying(false)
                            setStepIndex(Number(e.target.value))
                          }}
                          aria-label="Execution step slider"
                        />
                        <select
                          value={playSpeedMs}
                          onChange={(e) => setPlaySpeedMs(Number(e.target.value))}
                          style={{
                            fontSize: '11.5px',
                            padding: '3px 6px',
                            borderRadius: '5px',
                            border: '1px solid var(--border)',
                            background: 'var(--surface)',
                            color: 'var(--text)',
                          }}
                          aria-label="Playback speed"
                        >
                          <option value={1000}>Slow</option>
                          <option value={650}>Normal</option>
                          <option value={280}>Fast</option>
                        </select>
                      </div>

                      {currentStep && (
                        <div className="active-code-banner">
                          <strong>Executed Line {currentStep.line}:</strong>
                          <code>{(lines[currentStep.line - 1] || '').trim() || '<empty>'}</code>
                          {currentStep.nextLine && (
                            <span style={{ marginLeft: 'auto', color: 'var(--text-subtle)' }}>
                              Next → Line {currentStep.nextLine}
                            </span>
                          )}
                        </div>
                      )}

                      <div style={{ marginBottom: '10px' }}>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 600,
                            color: 'var(--text-muted)',
                            marginBottom: '6px',
                          }}
                        >
                          Variables State
                        </div>
                        {varEntries.length === 0 ? (
                          <div style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>
                            No local variables created yet.
                          </div>
                        ) : (
                          <table className="var-table">
                            <thead>
                              <tr>
                                <th>Variable</th>
                                <th>Type</th>
                                <th>Value</th>
                              </tr>
                            </thead>
                            <tbody>
                              {varEntries.map(([name, info]) => {
                                const prevInfo = prevStep?.vars?.[name]
                                const changed =
                                  !prevInfo ||
                                  prevInfo.value !== info.value ||
                                  prevInfo.type !== info.type
                                return (
                                  <tr key={name} className={changed ? 'var-row-changed' : ''}>
                                    <td>
                                      <code>{name}</code>
                                    </td>
                                    <td>
                                      <code>{info.type}</code>
                                    </td>
                                    <td>
                                      <code>{info.value}</code>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        )}
                      </div>

                      <div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 600,
                            color: 'var(--text-muted)',
                            marginBottom: '6px',
                          }}
                        >
                          Output (up to Step {stepIndex + 1})
                        </div>
                        <div className="output-console">
                          {currentStep?.stdout || '(no output yet at this step)'}
                        </div>
                      </div>
                    </>
                  )}

                  {traceResult.truncated && (
                    <div className="callout warn">
                      Step trace stopped at 350 steps to prevent infinite loops in the visualizer.
                    </div>
                  )}
                  {traceResult.error && <div className="error-console">{traceResult.error}</div>}
                </>
              )}
            </>
          ) : (
            <>
              {!directResult ? (
                <div className="callout">
                  Click <strong>Final Output</strong> to run the entire Python script directly.
                </div>
              ) : (
                <>
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      marginBottom: '6px',
                    }}
                  >
                    Standard Output
                  </div>
                  <div className="output-console">
                    {directResult.output || '(program finished with no printed output)'}
                  </div>
                  {directResult.error && <div className="error-console">{directResult.error}</div>}
                </>
              )}
            </>
          )}
        </div>
      </div>
      </div>
    </section>
  )
}
