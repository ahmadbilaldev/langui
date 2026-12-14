import Link from 'next/link'

import CollectionThumb from '@component/CollectionThumb'

export default function CollectionCard({ componentData }) {
  const componentCountPluralize =
    componentData.count > 1 ? 'components' : 'component'
  const componentCount = `${componentData.count} ${componentCountPluralize}`

  return (
    <>
      <CollectionThumb
        thumbHtml={componentData.preview}
        thumbTitle={`${componentData.title} preview`}
      />

      <div className="tile__meta">
        <h2>
          <Link
            href={`/${componentData.category}/${componentData.slug}`}
            className="tile__link"
          >
            {componentData.title}
          </Link>
        </h2>
        <span>{componentCount}</span>
      </div>
    </>
  )
}
