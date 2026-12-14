import CollectionCard from '@component/CollectionCard'

export default function CollectionGrid({ componentItems }) {
  const sortByPromptKeyword = (first, second) => {
    const hasPromptFirst = first.title.includes('Prompt')
    const hasPromptSecond = second.title.includes('Prompt')

    if (hasPromptFirst && !hasPromptSecond) {
      return -1
    } else if (!hasPromptFirst && hasPromptSecond) {
      return 1
    } else {
      return 0
    }
  }
  const arrangedComponents = componentItems.sort(sortByPromptKeyword)

  return (
    <ul className="tiles">
      {arrangedComponents.map((componentData) => (
        <li key={componentData.slug} className="tile">
          <CollectionCard componentData={componentData} />
        </li>
      ))}
    </ul>
  )
}
