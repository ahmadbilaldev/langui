'use client'

import { useEffect, useRef } from 'react'

// The rail beside the previews. It scrolls on its own, so it brings the
// current collection into view when the page opens.
export default function CollectionRail({ children }) {
  const refRail = useRef(null)

  useEffect(() => {
    const rail = refRail.current
    const currentLink = rail?.querySelector('[aria-current="page"]')

    if (currentLink) {
      rail.scrollTop = currentLink.offsetTop - rail.clientHeight / 2
    }
  }, [])

  return (
    <nav aria-label="Collections" className="side side--rail" ref={refRail}>
      {children}
    </nav>
  )
}
