'use client'

import { useEffect, useRef, useState } from 'react'

import { useInView } from 'react-intersection-observer'

import { componentPreviewHtml, componentPreviewJsx } from '@util/transformers'

import PreviewBreakpoints from '@/components/PreviewBreakpoints'
import PreviewCode from '@component/PreviewCode'
import PreviewCopy from '@component/PreviewCopy'
import PreviewDark from '@component/PreviewDark'
import PreviewIframe from '@component/PreviewIframe'
import PreviewTitle from '@component/PreviewTitle'
import PreviewView from '@component/PreviewView'

export default function ComponentPreview({
  componentData,
  componentContainer,
  headingLevel = 2,
}) {
  const refIframe = useRef(null)

  const {
    id: componentId,
    title: componentTitle,
    slug: componentSlug,
    category: componentCategory,
    container: componentSpace,
    dark: componentHasDark,
    interactive: componentHasInteractive,
    initialCode = '',
  } = componentData

  const trueComponentContainer = componentSpace
    ? componentSpace
    : componentContainer

  // The page hands over the markup it was built with, so the preview is on
  // screen before any script runs.
  const [componentCode, setComponentCode] = useState(initialCode)
  const [componentHtml, setComponentHtml] = useState(
    initialCode
      ? componentPreviewHtml(initialCode, trueComponentContainer, true)
      : ''
  )
  const [componentJsx, setComponentJsx] = useState(
    initialCode ? componentPreviewJsx(initialCode) : ''
  )
  const [showPreview, setShowPreview] = useState(true)
  const [previewWidth, setPreviewWidth] = useState('100%')
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isInteractive, setIsInteractive] = useState(false)
  const [isJsx, setIsJsx] = useState(false)

  const { ref, inView } = useInView({
    threshold: 0,
    triggerOnce: true,
  })

  const componentHash = `component-${componentId}`

  useEffect(() => {
    if (inView && !initialCode) {
      fetchHtml({
        useDark: isDarkMode,
      })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  useEffect(() => {
    if (inView) {
      fetchHtml({
        useDark: isDarkMode,
        useInteractive: isInteractive,
      })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDarkMode, isInteractive])

  async function fetchHtml(useOptions = {}) {
    const { useDark, useInteractive } = useOptions

    const useDarkMode = componentHasDark && useDark
    const useInteractiveMode = componentHasInteractive && useInteractive

    const componentPath = [
      componentId,
      useDarkMode && 'dark',
      useInteractiveMode && 'interactive',
    ]
      .filter(Boolean)
      .join('-')

    const componentUrl = `/components/${componentCategory}-${componentSlug}/${componentPath}.html`

    const fetchResponse = await fetch(componentUrl)
    const textResponse = await fetchResponse.text()
    const transformedHtml = componentPreviewHtml(
      textResponse,
      trueComponentContainer,
      useDark
    )
    const transformedJsx = componentPreviewJsx(textResponse)

    setComponentCode(textResponse)
    setComponentHtml(transformedHtml)
    setComponentJsx(transformedJsx)
  }

  return (
    <div className="sample" ref={ref} id={componentHash}>
      <div className="sample__bar">
        <PreviewTitle
          componentTitle={componentTitle}
          componentHash={componentHash}
          headingLevel={headingLevel}
        />

        {componentCode && (
          <div className="sample__tools">
            <PreviewBreakpoints
              handleSetPreviewWidth={setPreviewWidth}
              previewWidth={previewWidth}
            />

            <PreviewView
              handleSetShowPreview={setShowPreview}
              showPreview={showPreview}
            />

            {componentHasDark && (
              <PreviewDark
                isDarkMode={isDarkMode}
                handleSetIsDarkMode={setIsDarkMode}
              />
            )}

            <PreviewCopy componentCode={isJsx ? componentJsx : componentCode} />
          </div>
        )}
      </div>

      <PreviewIframe
        showPreview={showPreview}
        componentHtml={componentHtml}
        componentTitle={componentTitle}
        previewWidth={previewWidth}
        refIframe={refIframe}
        previewDark={componentHasDark && isDarkMode}
      />

      <PreviewCode
        showPreview={showPreview}
        handleSetIsJsx={setIsJsx}
        isJsx={isJsx}
        showToggle={!isInteractive}
        componentCode={isJsx ? componentJsx : componentCode}
      />
    </div>
  )
}
