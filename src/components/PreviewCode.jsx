import { useEffect } from 'react'

import Prism from 'prismjs'
require('prismjs/components/prism-jsx.min')

export default function PreviewCode({
  showPreview,
  componentCode = '',
  handleSetIsJsx,
  showToggle = false,
  isJsx = false,
}) {
  useEffect(() => Prism.highlightAll(), [componentCode])

  return (
    <div className="code" hidden={showPreview}>
      {showToggle && handleSetIsJsx && (
        <div className="code__bar">
          <div className="seg" role="group" aria-label="Code format">
            <button
              type="button"
              onClick={() => handleSetIsJsx(!isJsx)}
              disabled={!isJsx}
              aria-pressed={!isJsx}
            >
              HTML
            </button>
            <button
              type="button"
              onClick={() => handleSetIsJsx(!isJsx)}
              disabled={isJsx}
              aria-pressed={isJsx}
            >
              JSX
            </button>
          </div>
        </div>
      )}

      <pre>
        <code className={`${isJsx ? 'language-jsx' : 'language-html'}`}>
          {componentCode}
        </code>
      </pre>
    </div>
  )
}
