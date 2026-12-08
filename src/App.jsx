import React, { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  Briefcase,
  GraduationCap,
  Maximize2,
  Minimize2,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
} from 'lucide-react'
import Sidebar from './components/Sidebar'
import LessonPane from './components/LessonPane'
import PythonPlayground from './components/PythonPlayground'
import { CURRICULUM_TOPICS } from './data/curriculum'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('pyde_theme') || 'light')
  const [studyMode, setStudyMode] = useState(
    () => localStorage.getItem('pyde_mode') || 'beginner'
  )
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [focusReader, setFocusReader] = useState(false)

  // Default to Topic 1 Overview for a clean landing page
  const [selectedTopicId, setSelectedTopicId] = useState('topic-1')
  const [selectedView, setSelectedView] = useState('overview')

  // Split pane width percentage for left lesson pane
  const [splitPct, setSplitPct] = useState(52)
  const [isDragging, setIsDragging] = useState(false)
  const splitContainerRef = useRef(null)

  const activeTopic =
    CURRICULUM_TOPICS.find((t) => t.id === selectedTopicId) || CURRICULUM_TOPICS[0]

  const getDefaultSnippet = (topic, view) => {
    const q = topic.questions?.find((item) => item.id === view)
    if (q) return q.starterCode || q.optimizedCode || q.userCode || ''
    if (topic.examples?.length) return topic.examples[0].code
    return '# Write Python 3 code here and click "Run Step-by-Step" or "Final Output"\nprint("Hello, Data Engineering!")'
  }

  const [editorCode, setEditorCode] = useState(() =>
    getDefaultSnippet(CURRICULUM_TOPICS[0], 'overview')
  )
  const [resetSourceCode, setResetSourceCode] = useState(editorCode)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('pyde_theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('pyde_mode', studyMode)
  }, [studyMode])

  useEffect(() => {
    if (!isDragging) return
    const handleMouseMove = (e) => {
      if (!splitContainerRef.current) return
      const rect = splitContainerRef.current.getBoundingClientRect()
      const nextPct = ((e.clientX - rect.left) / rect.width) * 100
      setSplitPct(Math.min(72, Math.max(28, nextPct)))
    }
    const handleMouseUp = () => setIsDragging(false)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  const handleSelectTopicView = (topicId, view) => {
    const nextTopic = CURRICULUM_TOPICS.find((t) => t.id === topicId) || CURRICULUM_TOPICS[0]
    setSelectedTopicId(topicId)
    setSelectedView(view)
    const nextSnippet = getDefaultSnippet(nextTopic, view)
    setEditorCode(nextSnippet)
    setResetSourceCode(nextSnippet)
  }

  const handleLoadCode = (code) => {
    setFocusReader(false)
    setEditorCode(code)
    setResetSourceCode(code)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          {!focusReader && (
            <button
              className="icon-btn"
              onClick={() => setSidebarOpen((o) => !o)}
              title={sidebarOpen ? 'Collapse topics sidebar' : 'Expand topics sidebar'}
            >
              {sidebarOpen ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
            </button>
          )}
          <div className="brand-title">
            <BookOpen size={17} color="var(--accent)" />
            <span>Python for Data Engineering</span>
            <span className="brand-badge">Pyodide Live</span>
          </div>
        </div>

        <div className="topbar-right">
          <div className="segmented" role="group" aria-label="Study mode">
            <button
              className={studyMode === 'beginner' ? 'active' : ''}
              onClick={() => setStudyMode('beginner')}
              title="Show beginner hints and step-by-step explanations"
            >
              <GraduationCap size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              Beginner
            </button>
            <button
              className={studyMode === 'interview' ? 'active' : ''}
              onClick={() => setStudyMode('interview')}
              title="Show DE interview complexity, edge cases, and optimizations"
            >
              <Briefcase size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              DE Interview
            </button>
          </div>

          <button
            className={`icon-btn ${focusReader ? 'active' : ''}`}
            onClick={() => setFocusReader((f) => !f)}
            title="Toggle distraction-free Immersive Focus Reader"
          >
            {focusReader ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {focusReader ? 'Exit Focus' : 'Focus Reader'}
          </button>

          <button
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            title="Switch Light / Dark theme"
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </header>

      <div className="workspace">
        {!focusReader && sidebarOpen && (
          <Sidebar
            topics={CURRICULUM_TOPICS}
            selectedTopicId={selectedTopicId}
            selectedView={selectedView}
            onSelectTopicView={handleSelectTopicView}
          />
        )}

        <div className="split-container" ref={splitContainerRef}>
          <div
            className="pane-wrapper"
            style={{ width: focusReader ? '100%' : `${splitPct}%`, height: '100%' }}
          >
            <LessonPane
              topic={activeTopic}
              selectedView={selectedView}
              onSelectView={(view) => handleSelectTopicView(activeTopic.id, view)}
              studyMode={studyMode}
              focusReader={focusReader}
              onLoadCode={handleLoadCode}
            />
          </div>

          {!focusReader && (
            <>
              <div
                className={`split-resizer ${isDragging ? 'dragging' : ''}`}
                onMouseDown={() => setIsDragging(true)}
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize lesson and playground panels"
              />
              <div
                className="pane-wrapper"
                style={{ width: `${100 - splitPct}%`, height: '100%' }}
              >
                <PythonPlayground
                  code={editorCode}
                  onChangeCode={setEditorCode}
                  onResetCode={() => setEditorCode(resetSourceCode)}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
