import matter from 'gray-matter'
import { join } from 'path'
import { promises as fs } from 'fs'
import CollectionGrid from '@component/CollectionGrid'
import { getComponentCode, getThumbnailHtml } from '@util/catalogue'

export async function generateMetadata({ params }) {
  const { categoryData } = await getCategory(await params)

  return {
    title: `AI Tailwind ${categoryData.title} | LangUI`,
    description: categoryData.description,
    openGraph: {
      title: `AI Tailwind ${categoryData.title} | LangUI`,
      description: categoryData.description,
      url: 'https://www.LangUI.dev/',
      siteName: 'LangUI',
      type: 'website',
      images: ['https://www.LangUI.dev/og.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `AI Tailwind ${categoryData.title} | LangUI`,
      description: categoryData.description,
    },
  }
}

export const dynamicParams = false

export async function generateStaticParams() {
  const categorySlugs = await fs.readdir(
    join(process.cwd(), '/src/data/categories')
  )

  return categorySlugs.map((categorySlug) => ({
    category: categorySlug.replace('.mdx', ''),
  }))
}

async function getCategory(params) {
  const componentsPath = join(process.cwd(), '/src/data/components')
  const categoriesPath = join(process.cwd(), '/src/data/categories')

  const categorySlug = params.category
  const categoryPath = join(categoriesPath, `${categorySlug}.mdx`)

  const componentSlugs = await fs.readdir(componentsPath)
  const categoryItem = await fs.readFile(categoryPath, 'utf-8')

  const { data: categoryData } = matter(categoryItem)

  const componentItems = await Promise.all(
    componentSlugs
      .filter((componentSlug) => componentSlug.startsWith(`${categorySlug}-`))
      .map(async (componentSlug) => {
        const componentPath = join(componentsPath, componentSlug)
        const componentItem = await fs.readFile(componentPath, 'utf-8')

        const { data: componentData } = matter(componentItem)

        const componentSlugFormatted = componentSlug.replace('.mdx', '')
        const componentSlugTrue = componentSlugFormatted.replace(
          `${categorySlug}-`,
          ''
        )
        const componentCount = Object.values(componentData.components).length

        // The thumbnail runs the collection's fullest component.
        const previews = await Promise.all(
          Object.entries(componentData.components).map(
            async ([previewId, previewItem]) => ({
              previewItem,
              previewCode: await getComponentCode(
                categorySlug,
                componentSlugTrue,
                previewId,
                !!previewItem.dark
              ),
            })
          )
        )
        const { previewItem, previewCode } = previews.reduce(
          (fullest, preview) =>
            preview.previewCode.length > fullest.previewCode.length
              ? preview
              : fullest
        )

        return {
          title: componentData.title,
          slug: componentSlugTrue,
          category: componentData.category,
          emoji: componentData.emoji,
          glyph: componentData.glyph || '',
          count: componentCount,
          preview: getThumbnailHtml(
            previewCode,
            previewItem.container || componentData.container
          ),
        }
      })
  )

  return {
    categoryData,
    componentItems,
  }
}

export default async function Page({ params }) {
  const { categoryData, componentItems } = await getCategory(await params)

  const componentCount = componentItems.reduce(
    (count, componentItem) => count + componentItem.count,
    0
  )
  const categoryHeadline =
    categoryData.headline ||
    'responsive and dark mode enabled components to build your AI LLM apps.'

  return (
    <>
      <section className="banner">
        <div className="container">
          <h1>
            {componentCount} {categoryHeadline}
          </h1>
        </div>
      </section>

      <section className="pb-section">
        <div className="container">
          <CollectionGrid componentItems={componentItems} />
        </div>
      </section>
    </>
  )
}
