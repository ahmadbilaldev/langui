// Generates the machine-readable distribution files from the component data:
//
//   public/llms.txt       index of every collection and component
//   public/llms-full.txt  the same index with each component's HTML inlined
//   public/r/index.json   shadcn-compatible registry catalog (also written as
//                         public/r/registry.json, the name the shadcn CLI uses)
//   public/r/<name>.json  one shadcn registry item per component
//
// Everything is derived from src/data/categories/*.mdx,
// src/data/components/*.mdx and public/components/, so new categories and
// collections are picked up without touching this file.
//
// Run with `node scripts/generate-distribution.mjs` (wired into `postbuild`).

import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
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

// src/utils/transformers.js is an ES module inside a package without
// `"type": "module"`, which older Node 20 releases refuse to import from disk.
// It has no imports of its own, so load it from a data URL instead.
async function loadTransformers() {
  const source = await readFile(join(rootDir, 'src/utils/transformers.js'))

  return import(`data:text/javascript;base64,${source.toString('base64')}`)
}

function toPascalCase(value) {
  const name = value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('')

  return /^[A-Z]/.test(name) ? name : `Component${name}`
}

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
    `Every component is also published as a shadcn-compatible registry item at \`${siteUrl}/r/<name>.json\`, where \`<name>\` is the identifier shown in backticks below (catalog: ${siteUrl}/r/index.json). Install one as a React component with \`npx shadcn@latest add ${siteUrl}/r/<name>.json\`.`,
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

function buildRegistry(collections, componentPreviewJsx) {
  const usedComponentNames = new Set()
  const items = []

  for (const collection of collections) {
    for (const component of collection.components) {
      let componentName = toPascalCase(`${collection.slug} ${component.title}`)

      if (usedComponentNames.has(componentName)) {
        componentName = `${componentName}${toPascalCase(component.id)}`
      }

      usedComponentNames.add(componentName)

      const jsx = componentPreviewJsx(component.html)
        .split('\n')
        .map((line) => (line ? `      ${line}` : line))
        .join('\n')

      const content = [
        `// ${collection.title}: ${component.title}`,
        `// ${collection.url}#component-${component.id}`,
        `export default function ${componentName}() {`,
        '  return (',
        '    <>',
        jsx,
        '    </>',
        '  )',
        '}',
        '',
      ].join('\n')

      items.push({
        $schema: 'https://ui.shadcn.com/schema/registry-item.json',
        name: component.name,
        type: 'registry:component',
        title: `${component.title} (${collection.title})`,
        description: `${component.title}, from the LangUI ${collection.title} collection. Tailwind CSS markup with light and dark mode, no JavaScript.`,
        categories: [collection.category, collection.slug],
        files: [
          {
            path: `components/langui/${component.name}.jsx`,
            type: 'registry:component',
            content,
          },
        ],
        meta: {
          category: collection.category,
          collection: collection.slug,
          id: component.id,
          container: collection.container,
          html: `${siteUrl}${component.canonicalHtmlPath}`,
          htmlPath: component.canonicalHtmlPath,
        },
      })
    }
  }

  return items
}

function buildRegistryIndex(items) {
  return {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'langui',
    homepage: siteUrl,
    items: items.map(({ $schema, files, ...item }) => ({
      ...item,
      files: files.map(({ content, ...file }) => file),
    })),
  }
}

function toJson(value) {
  return `${JSON.stringify(value, null, 2)}\n`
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

const { componentPreviewJsx } = await loadTransformers()
const registryItems = buildRegistry(collections, componentPreviewJsx)
const registryIndex = toJson(buildRegistryIndex(registryItems))

// Start clean so components removed from the data do not linger.
await rm(join(publicDir, 'r'), { recursive: true, force: true })
await writePublic('r/index.json', registryIndex)
await writePublic('r/registry.json', registryIndex)

for (const item of registryItems) {
  await writePublic(`r/${item.name}.json`, toJson(item))
}

console.log(
  `[distribution] ${collections.length} collections, ${componentCount} components -> public/llms.txt, public/llms-full.txt, public/r/`
)
