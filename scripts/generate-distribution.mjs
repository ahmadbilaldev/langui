// Generates the machine-readable distribution files from the component data:
//
//   public/llms.txt       index of every collection and component
//   public/llms-full.txt  the same index with each component's HTML inlined
//
// Everything is derived from src/data/categories/*.mdx,
// src/data/components/*.mdx and public/components/, so new categories and
// collections are picked up without touching this file.
//
// Run with `node scripts/generate-distribution.mjs` (wired into `postbuild`).

import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const matter = require('gray-matter')
const { siteUrl: defaultSiteUrl } = require('../sitemap.config.js')

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const categoriesDir = join(rootDir, 'src/data/categories')
const collectionsDir = join(rootDir, 'src/data/components')
const publicDir = join(rootDir, 'public')

const siteUrl = (process.env.LANGUI_SITE_URL || defaultSiteUrl).replace(
  /\/+$/,
  ''
)

const siteDescription =
  'Open source Tailwind CSS components for AI apps: prompt inputs, chat messages, sidebars and more. Free, MIT licensed, light and dark.'

function countDarkClasses(html) {
  return (html.match(/\bdark:/g) || []).length
}

async function readIfExists(filePath) {
  return existsSync(filePath) ? readFile(filePath, 'utf-8') : null
}

async function loadCategories() {
  const categories = {}

  if (!existsSync(categoriesDir)) {
    return categories
  }

  for (const fileName of (await readdir(categoriesDir)).sort()) {
    if (!fileName.endsWith('.mdx')) continue

    const { data } = matter(await readFile(join(categoriesDir, fileName)))

    categories[fileName.replace(/\.mdx$/, '')] = data
  }

  return categories
}

async function loadCollections() {
  const categories = await loadCategories()
  const collections = []

  for (const fileName of (await readdir(collectionsDir)).sort()) {
    if (!fileName.endsWith('.mdx')) continue

    // Same convention as app/[category]/[collection]: `<category>-<slug>.mdx`
    const dirName = fileName.replace(/\.mdx$/, '')
    const [category, ...slugParts] = dirName.split('-')
    const slug = slugParts.join('-')

    const { data } = matter(await readFile(join(collectionsDir, fileName)))

    const components = []

    for (const [id, item] of Object.entries(data.components || {})) {
      const lightPath = `/components/${dirName}/${id}.html`
      const darkPath = `/components/${dirName}/${id}-dark.html`

      const lightHtml = await readIfExists(join(publicDir, lightPath))
      const darkHtml = item?.dark
        ? await readIfExists(join(publicDir, darkPath))
        : null

      if (lightHtml === null) {
        console.warn(`[distribution] missing ${lightPath}, skipping`)
        continue
      }

      const hasDistinctDark = darkHtml !== null && darkHtml !== lightHtml

      // Most light files already carry their `dark:` classes and the dark file
      // is an identical copy. Where they differ, ship whichever one has the
      // `dark:` classes so a single snippet works in both modes.
      const useDark =
        hasDistinctDark &&
        countDarkClasses(darkHtml) > countDarkClasses(lightHtml)

      components.push({
        id,
        name: `${dirName}-${id}`,
        title: item?.title || `${data.title} ${id}`,
        htmlPath: lightPath,
        darkHtmlPath: hasDistinctDark ? darkPath : null,
        canonicalHtmlPath: useDark ? darkPath : lightPath,
        html: (useDark ? darkHtml : lightHtml).trim(),
      })
    }

    collections.push({
      dirName,
      category,
      categoryTitle: categories[category]?.title || category,
      slug,
      title: data.title || slug,
      container: data.container || '',
      url: `${siteUrl}/${category}/${slug}`,
      components,
    })
  }

  return collections
}

function llmsHeader() {
  return [
    '# LangUI',
    '',
    `> ${siteDescription}`,
    '',
    'Each component is a static HTML snippet styled only with Tailwind CSS utility classes (plus the `@tailwindcss/forms` plugin for form controls). There is no JavaScript and no runtime dependency. Dark mode uses Tailwind `dark:` classes, so one snippet covers both modes unless a separate dark variant is listed.',
    '',
    `- Website: ${siteUrl}`,
    '- Source: https://github.com/ahmadbilaldev/langui',
    '',
  ]
}

function buildLlmsTxt(collections) {
  const lines = llmsHeader()

  for (const collection of collections) {
    lines.push(`## ${collection.categoryTitle}: ${collection.title}`, '')
    lines.push(`Preview: ${collection.url}`, '')

    for (const component of collection.components) {
      const dark = component.darkHtmlPath
        ? ` Dark variant: ${siteUrl}${component.darkHtmlPath}`
        : ''

      lines.push(
        `- [${component.title}](${siteUrl}${component.htmlPath}): \`${component.name}\`.${dark}`
      )
    }

    lines.push('')
  }

  return lines.join('\n')
}

function buildLlmsFullTxt(collections) {
  const lines = llmsHeader()

  for (const collection of collections) {
    lines.push(`## ${collection.categoryTitle}: ${collection.title}`, '')
    lines.push(`Preview: ${collection.url}`, '')

    for (const component of collection.components) {
      lines.push(
        `### ${component.title} (\`${component.name}\`)`,
        '',
        `Source: ${siteUrl}${component.canonicalHtmlPath}`,
        '',
        '```html',
        component.html,
        '```',
        ''
      )
    }
  }

  return lines.join('\n')
}

async function writePublic(relativePath, content) {
  const filePath = join(publicDir, relativePath)

  await mkdir(dirname(filePath), { recursive: true })
  await writeFile(filePath, content)
}

const collections = await loadCollections()
const componentCount = collections.reduce(
  (total, collection) => total + collection.components.length,
  0
)

await writePublic('llms.txt', buildLlmsTxt(collections))
await writePublic('llms-full.txt', buildLlmsFullTxt(collections))

console.log(
  `[distribution] ${collections.length} collections, ${componentCount} components -> public/llms.txt, public/llms-full.txt`
)
