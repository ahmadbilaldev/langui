'use client'

import { useState } from 'react'

// The hero's visual: library components running live, one frame per kind.
export default function HeroComponentsPreview({ frames = [] }) {
  const [activeFrame, setActiveFrame] = useState(frames[0]?.id)

  function handleKeyDown(event) {
    const frameIndex = frames.findIndex((frame) => frame.id === activeFrame)
    const frameStep =
      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0

    if (!frameStep) {
      return
    }

    const nextFrame =
      frames[(frameIndex + frameStep + frames.length) % frames.length]

    setActiveFrame(nextFrame.id)
    document.getElementById(`hero-tab-${nextFrame.id}`)?.focus()
  }

  return (
    <div className="hero__visual">
      <div
        className="seg seg--lg"
        role="tablist"
        aria-label="Component kind"
        onKeyDown={handleKeyDown}
      >
        {frames.map((frame) => (
          <button
            key={frame.id}
            type="button"
            role="tab"
            id={`hero-tab-${frame.id}`}
            aria-selected={activeFrame === frame.id}
            aria-controls={`hero-panel-${frame.id}`}
            tabIndex={activeFrame === frame.id ? 0 : -1}
            onClick={() => setActiveFrame(frame.id)}
          >
            {frame.label}
          </button>
        ))}
      </div>

      {frames.map((frame, frameIndex) => (
        <figure
          key={frame.id}
          className="frame"
          role="tabpanel"
          id={`hero-panel-${frame.id}`}
          aria-labelledby={`hero-tab-${frame.id}`}
          hidden={activeFrame !== frame.id}
        >
          <iframe
            srcDoc={frame.html}
            title={frame.title}
            loading={frameIndex ? 'lazy' : 'eager'}
          ></iframe>
        </figure>
      ))}
    </div>
  )
}
