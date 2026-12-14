'use client'

import { useEffect, useRef } from 'react'

// A live thumbnail. The component runs at the largest scale at which it still
// fits its frame, so a badge is not a speck and a sidebar is not cropped.
const thumbScales = [1.5, 1, 0.75, 0.5]
const fillsTheScreen = /(?<![\w-])(h-screen|max-h-screen|h-\[\d+vh\])/

export default function CollectionThumb({ thumbHtml, thumbTitle }) {
  const refFrame = useRef(null)
  const refIframe = useRef(null)

  function fitScale() {
    const frame = refFrame.current
    const iframe = refIframe.current
    const iframeRoot = iframe?.contentDocument?.documentElement

    if (!frame || !iframeRoot || !iframe.contentDocument.body?.children.length) {
      return
    }

    if (fillsTheScreen.test(thumbHtml)) {
      return
    }

    const frameWidth = frame.clientWidth
    const frameHeight = frame.clientHeight

    // Only a component that is narrow by nature (a badge, a pair of buttons)
    // is enlarged. One that fills its width would just be squeezed.
    iframe.style.width = `${frameWidth}px`

    const contentEdges = [
      ...(iframe.contentDocument.body.firstElementChild?.children || []),
    ].map((child) => child.getBoundingClientRect())
    const contentWidth = contentEdges.length
      ? Math.max(...contentEdges.map((edge) => edge.right)) -
        Math.min(...contentEdges.map((edge) => edge.left))
      : frameWidth
    const isNarrow = contentWidth <= frameWidth * 0.62

    for (const thumbScale of thumbScales) {
      if (thumbScale > 1 && !isNarrow) {
        continue
      }

      iframe.style.width = `${frameWidth / thumbScale}px`
      iframe.style.height = '0px'

      const fitsFrame =
        iframeRoot.scrollHeight * thumbScale <= frameHeight &&
        iframeRoot.scrollWidth <= iframeRoot.clientWidth + 1
      const isSmallest = thumbScale === thumbScales[thumbScales.length - 1]

      if (fitsFrame || isSmallest) {
        iframe.style.height = `${frameHeight / thumbScale}px`
        iframe.style.transform = `scale(${thumbScale})`

        return
      }
    }
  }

  useEffect(() => {
    fitScale()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="thumb" ref={refFrame}>
      <iframe
        srcDoc={thumbHtml}
        title={thumbTitle}
        aria-hidden="true"
        tabIndex={-1}
        loading="lazy"
        ref={refIframe}
        onLoad={fitScale}
      ></iframe>
    </div>
  )
}
