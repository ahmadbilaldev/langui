import Link from 'next/link'

export default function HomeCatalogue({ catalogue }) {
  const componentCount = catalogue.reduce(
    (count, category) => count + category.count,
    0
  )
  const collectionCount = catalogue.reduce(
    (count, category) => count + category.collections.length,
    0
  )

  return (
    <section className="band py-section-s">
      <div className="container">
        <div className="head">
          <h2>
            {componentCount} components, {collectionCount} collections
          </h2>
        </div>

        <div className="catalogue">
          {catalogue.map((category) => (
            <div key={category.slug}>
              <div className="catalogue__head">
                <h3>
                  <Link href={`/${category.slug}`}>{category.title}</Link>
                </h3>
                <span>{category.count}</span>
              </div>

              <ul
                className={
                  category.collections.length > 8 ? 'index index--two' : 'index'
                }
              >
                {category.collections.map((collection) => (
                  <li key={collection.slug}>
                    <Link href={`/${category.slug}/${collection.slug}`}>
                      {collection.title.replace(`${category.title} `, '')}
                      <span>{collection.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
