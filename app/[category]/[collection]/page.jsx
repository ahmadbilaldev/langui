import matter from 'gray-matter'
import { join } from 'path'
import { promises as fs } from 'fs'
import { MDXRemote } from 'next-mdx-remote/rsc'

import CollectionLinks from '@component/CollectionLinks'
import ComponentsList from '@/components/ComponentsList'
import { getCatalogue, getComponentCode } from '@util/catalogue'

const mdxComponents = {
  ComponentsList,
}

const componentsDirectory = join(process.cwd(), '/src/data/components')

export async function generateMetadata({ params }) {
  const { collectionData } = await getCollection(await params)

  return {
    title: `${collectionData.seo.title} | LangUI`,
    description: collectionData.seo.description,
    openGraph: {
      title: `${collectionData.seo.title} | LangUI`,
      description: collectionData.seo.description,
      url: 'https://www.LangUI.dev/',
      siteName: 'LangUI',
      type: 'website',
      images: ['https://www.LangUI.dev/og.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${collectionData.seo.title} | LangUI`,
      description: collectionData.seo.description,
    },
  }
}

export const dynamicParams = false

export async function generateStaticParams() {
  const componentSlugs = await fs.readdir(componentsDirectory)

  return componentSlugs.map((componentSlug) => {
    const [category, ...collection] = componentSlug
      .replace('.mdx', '')
      .split('-')

    return { category, collection: collection.join('-') }
  })
}

async function getCollection(params) {
  const componentPath = join(
    componentsDirectory,
    `${params.category}-${params.collection}.mdx`
  )

  const postItem = await fs.readFile(componentPath, 'utf-8')

  const { content, data: frontmatter } = matter(postItem)

  return {
    collectionData: {
      ...frontmatter,
      slug: params.collection,
    },
    collectionContent: content,
  }
}

export default async function Page({ params }) {
  const { collectionData, collectionContent } = await getCollection(
    await params
  )

  const catalogue = await getCatalogue()

  const componentsData = {
    componentContainer: collectionData.container || '',
    componentsData: await Promise.all(
      Object.entries(collectionData.components).map(
        async ([componentId, componentItem]) => {
          return {
            id: componentId,
            title: componentItem.title,
            slug: collectionData.slug,
            category: collectionData.category,
            container: componentItem.container || '',
            creator: componentItem.creator || '',
            dark: !!componentItem.dark,
            interactive: !!componentItem.interactive,
            initialCode: await getComponentCode(
              collectionData.category,
              collectionData.slug,
              componentId,
              !!componentItem.dark
            ),
          }
        }
      )
    ),
  }

  return (
    <div className="container workbench">
      <CollectionLinks
        catalogue={catalogue}
        currentCategory={collectionData.category}
        currentCollection={collectionData.slug}
      />

      <div className="min-w-0">
        <MDXRemote
          source={collectionContent}
          components={mdxComponents}
          options={{ scope: componentsData, blockJS: false }}
        />
      </div>
    </div>
  )
}
