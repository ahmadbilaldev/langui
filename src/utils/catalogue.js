import matter from 'gray-matter'
import { join } from 'path'
import { promises as fs } from 'fs'
import { componentPreviewHtml } from '@util/transformers'

const categoriesPath = join(process.cwd(), '/src/data/categories')
const componentsPath = join(process.cwd(), '/src/data/components')
const publicPath = join(process.cwd(), '/public/components')

// Every category with its collections, read from the same files the pages use.
export async function getCatalogue() {
  const categoryFiles = (await fs.readdir(categoriesPath)).sort()
  const componentFiles = (await fs.readdir(componentsPath)).sort()

  return Promise.all(
    categoryFiles.map(async (categoryFile) => {
      const categorySlug = categoryFile.replace('.mdx', '')
      const categoryItem = await fs.readFile(
        join(categoriesPath, categoryFile),
        'utf-8'
      )
      const { data: categoryData } = matter(categoryItem)

      const collections = await Promise.all(
        componentFiles
          .filter((componentFile) =>
            componentFile.startsWith(`${categorySlug}-`)
          )
          .map(async (componentFile) => {
            const componentItem = await fs.readFile(
              join(componentsPath, componentFile),
              'utf-8'
            )
            const { data: componentData } = matter(componentItem)

            return {
              title: componentData.title,
              slug: componentFile
                .replace('.mdx', '')
                .replace(`${categorySlug}-`, ''),
              category: categorySlug,
              container: componentData.container || '',
              components: componentData.components,
              count: Object.keys(componentData.components).length,
            }
          })
      )

      return {
        slug: categorySlug,
        title: categoryData.title,
        collections,
        count: collections.reduce(
          (count, collection) => count + collection.count,
          0
        ),
      }
    })
  )
}

// The markup of one component, as the library ships it.
export async function getComponentCode(category, collection, id, dark = true) {
  const componentFile = join(
    publicPath,
    `${category}-${collection}`,
    `${id}${dark ? '-dark' : ''}.html`
  )

  return fs.readFile(componentFile, 'utf-8')
}

// A whole preview document for a thumbnail: the first component of a
// collection, centred in its frame.
export function getThumbnailHtml(componentCode, componentContainer = '') {
  return componentPreviewHtml(
    `<div class="w-full ${componentContainer}">${componentCode}</div>`,
    'flex min-h-screen items-center',
    true
  )
}
