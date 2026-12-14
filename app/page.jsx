import HeroBanner from '@component/HeroBanner'
import HeroFeatures from '@component/HeroFeatures'
import HomeCatalogue from '@component/HomeCatalogue'
import HomePlayground from '@component/HomePlayground'
import { getCatalogue, getComponentCode } from '@util/catalogue'
import { componentPreviewHtml } from '@util/transformers'

// The components the home page runs live. Each is a file the library ships.
const heroTerminal = [
  ['terminal', 'tool-calls', 1],
  ['terminal', 'prompt-inputs', 2],
  ['terminal', 'status-lines', 1],
]
const heroWeb = ['components', 'prompt-containers', 4]
const playground = ['components', 'prompt-messages', 2]

export default async function Page() {
  const catalogue = await getCatalogue()

  const terminalCode = await Promise.all(
    heroTerminal.map((component) => getComponentCode(...component))
  )
  const webCode = await getComponentCode(...heroWeb)

  const frames = [
    {
      id: 'terminal',
      label: 'Terminal',
      title: 'Terminal components: tool calls, a prompt and a status bar',
      // The status bar needs a line to itself, so it steps aside in a
      // narrow frame.
      html: componentPreviewHtml(
        `${terminalCode[0]}
        ${terminalCode[1]}
        <div class="hero-status">${terminalCode[2]}</div>
        <style>@media (max-width: 42rem) { .hero-status { display: none; } }</style>`,
        'flex min-h-screen flex-col justify-center gap-6 p-4',
        true
      ),
    },
    {
      id: 'web',
      label: 'Web',
      title: 'Web component: a prompt container',
      html: componentPreviewHtml(webCode, 'p-2', true),
    },
  ]

  const [playgroundCategory, playgroundSlug, playgroundId] = playground
  const playgroundCollection = catalogue
    .find((category) => category.slug === playgroundCategory)
    .collections.find((collection) => collection.slug === playgroundSlug)
  const playgroundItem = playgroundCollection.components[playgroundId]

  const playgroundData = {
    id: String(playgroundId),
    title: playgroundItem.title,
    slug: playgroundSlug,
    category: playgroundCategory,
    container: playgroundItem.container || '',
    creator: playgroundItem.creator || '',
    dark: !!playgroundItem.dark,
    interactive: !!playgroundItem.interactive,
    initialCode: await getComponentCode(
      playgroundCategory,
      playgroundSlug,
      playgroundId,
      !!playgroundItem.dark
    ),
  }

  return (
    <>
      <HeroBanner frames={frames} />
      <HomePlayground
        componentData={playgroundData}
        componentContainer={playgroundCollection.container}
      />
      <HomeCatalogue catalogue={catalogue} />
      <HeroFeatures />
    </>
  )
}
