export default function PreviewView({ showPreview, handleSetShowPreview }) {
  return (
    <div className="seg" role="group" aria-label="View">
      <button
        type="button"
        onClick={() => handleSetShowPreview(!showPreview)}
        disabled={showPreview}
        aria-pressed={showPreview}
      >
        Preview
      </button>
      <button
        type="button"
        onClick={() => handleSetShowPreview(!showPreview)}
        disabled={!showPreview}
        aria-pressed={!showPreview}
      >
        Code
      </button>
    </div>
  )
}
