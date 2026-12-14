import { useEffect } from 'react'

// Layouts that fill the screen (a sidebar, a whole chat) get a fixed stage.
// Everything else gets a frame the height of its own content.
const fillsTheScreen = /(?<![\w-])(h-screen|max-h-screen|h-\[\d+vh\])/
const stageHeight = 640
const minHeight = 160
const maxHeight = 720

export default function PreviewIframe({
  showPreview,
  componentHtml,
  componentTitle,
  previewWidth = '100%',
  refIframe,
  previewDark,
}) {
  function fitHeight() {
    const iframe = refIframe.current
    const iframeDocument = iframe?.contentDocument

    if (!iframeDocument?.body || !iframe.offsetParent) {
      return
    }

    // On a phone a frame never takes more than most of the screen.
    const heightCap =
      window.innerWidth < 640
        ? Math.round(window.innerHeight * 0.7)
        : maxHeight

    if (fillsTheScreen.test(componentHtml)) {
      iframe.style.height = `${Math.min(stageHeight, heightCap)}px`

      return
    }

    iframe.style.height = '0px'

    const contentHeight = iframeDocument.documentElement.scrollHeight

    iframe.style.height = `${Math.min(
      Math.max(contentHeight, minHeight),
      heightCap
    )}px`
  }

  useEffect(() => {
    fitHeight()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewWidth, showPreview])

  return (
    <figure
      className="frame"
      data-mode={previewDark ? 'dark' : 'light'}
      hidden={!showPreview}
    >
      <iframe
        height="400"
        loading="lazy"
        srcDoc={componentHtml}
        style={{ maxWidth: previewWidth }}
        title={`${componentTitle} Component`}
        ref={refIframe}
        onLoad={fitHeight}
      ></iframe>
    </figure>
  )
}
