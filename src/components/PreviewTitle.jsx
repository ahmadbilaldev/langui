export default function PreviewTitle({
  componentTitle,
  componentHash,
  headingLevel = 2,
}) {
  const Heading = `h${headingLevel}`

  return (
    <Heading className="sample__title">
      <a href={`#${componentHash}`}>
        <span aria-hidden="true">#</span>

        {componentTitle}
      </a>
    </Heading>
  )
}
