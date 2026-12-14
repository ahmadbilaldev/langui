import Link from 'next/link'

import CollectionRail from '@component/CollectionRail'

function CollectionList({ catalogue, currentCategory, currentCollection }) {
  return catalogue.map((category) => (
    <ul key={category.slug}>
      <li>
        <Link href={`/${category.slug}`} className="side__group">
          {category.title}
        </Link>
      </li>
      {category.collections.map((collection) => (
        <li key={collection.slug}>
          <Link
            href={`/${category.slug}/${collection.slug}`}
            aria-current={
              category.slug === currentCategory &&
              collection.slug === currentCollection
                ? 'page'
                : undefined
            }
          >
            {collection.title.replace(`${category.title} `, '')}
          </Link>
        </li>
      ))}
    </ul>
  ))
}

// Every collection, one click away: a rail beside the previews, and a
// disclosure where the screen is too narrow for one.
export default function CollectionLinks(props) {
  return (
    <>
      <CollectionRail>
        <CollectionList {...props} />
      </CollectionRail>

      <details className="side side--menu">
        <summary>All collections</summary>
        <nav aria-label="Collections">
          <CollectionList {...props} />
        </nav>
      </details>
    </>
  )
}
