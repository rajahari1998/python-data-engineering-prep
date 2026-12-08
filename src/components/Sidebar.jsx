import React, { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

export default function Sidebar({
  topics,
  selectedTopicId,
  selectedView,
  onSelectTopicView,
}) {
  const [expandedTopics, setExpandedTopics] = useState(() => ({
    [selectedTopicId]: true,
  }))

  const completedTopics = topics.filter((t) => t.status === 'completed').length
  const totalSolvedQs = topics.reduce(
    (sum, t) => sum + (t.questions ? t.questions.filter((q) => !q.pending).length : 0),
    0
  )

  const toggleExpand = (topicId) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }))
  }

  return (
    <aside className="sidebar" aria-label="Curriculum Sidebar">
      <div className="sidebar-header">
        <div className="progress-row">
          <strong>Curriculum Progress</strong>
          <span>
            {completedTopics}/{topics.length} Topics · {totalSolvedQs} Qs
          </span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${Math.round((completedTopics / topics.length) * 100)}%` }}
          />
        </div>
      </div>

      <div className="sidebar-scroll">
        {topics.map((topic) => {
          const isExpanded = Boolean(expandedTopics[topic.id])
          const isTopicSelected = selectedTopicId === topic.id

          return (
            <div key={topic.id} className="topic-group">
              <button
                className={`topic-btn ${isTopicSelected ? 'selected' : ''}`}
                onClick={() => {
                  setExpandedTopics((prev) => ({ ...prev, [topic.id]: true }))
                  onSelectTopicView(topic.id, 'overview')
                }}
              >
                <span className="topic-left">
                  <span
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleExpand(topic.id)
                    }}
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                  >
                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </span>
                  <span className={`status-dot ${topic.status}`} />
                  <span className="topic-title-text">
                    {topic.number}. {topic.shortTitle}
                  </span>
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-subtle)', flexShrink: 0 }}>
                  {topic.status === 'completed'
                    ? 'Done'
                    : topic.status === 'in_progress'
                    ? `${topic.solvedCount}/${topic.targetCount}`
                    : 'Soon'}
                </span>
              </button>

              {isExpanded && (
                <div className="subtopic-list">
                  <button
                    className={`sub-item-btn ${
                      isTopicSelected && selectedView === 'overview' ? 'active' : ''
                    }`}
                    onClick={() => onSelectTopicView(topic.id, 'overview')}
                  >
                    <span>Concept & Subtopics</span>
                  </button>

                  {topic.syntax && (
                    <button
                      className={`sub-item-btn ${
                        isTopicSelected && selectedView === 'syntax' ? 'active' : ''
                      }`}
                      onClick={() => onSelectTopicView(topic.id, 'syntax')}
                    >
                      <span>Syntax & Examples</span>
                    </button>
                  )}

                  {topic.subtopics?.length > 0 && !topic.syntax && (
                    <div className="sub-sub-list">
                      {topic.subtopics.map((sub) => (
                        <div key={sub.title}>
                          • <strong>{sub.title}</strong>
                          {sub.items?.length > 0 && (
                            <div style={{ paddingLeft: '10px', opacity: 0.85 }}>
                              {sub.items.join(' · ')}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {topic.questions?.map((q) => (
                    <button
                      key={q.id}
                      className={`sub-item-btn ${
                        isTopicSelected && selectedView === q.id ? 'active' : ''
                      }`}
                      onClick={() => onSelectTopicView(topic.id, q.id)}
                    >
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Q{q.number}: {q.title}
                      </span>
                      <span className={`diff-pill ${q.difficulty}`}>{q.difficulty}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
