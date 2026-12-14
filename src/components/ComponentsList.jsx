'use client'

import ComponentPreview from '@component/ComponentPreview'

export default function ComponentsList({ componentsData, componentContainer }) {
  return (
    <ul className="blocks">
      {componentsData.map((componentData) => (
        <li key={componentData.id}>
          <ComponentPreview
            componentData={componentData}
            componentContainer={componentContainer}
          />
        </li>
      ))}
    </ul>
  )
}
