import ComponentPreview from '@component/ComponentPreview'

// One library component with the same preview, code and copy controls the
// collection pages use.
export default function HomePlayground({ componentData, componentContainer }) {
  return (
    <section className="py-section-s">
      <div className="container">
        <div className="head">
          <h2>Every component ships as HTML and JSX, in dark and light</h2>
        </div>

        <ComponentPreview
          componentData={componentData}
          componentContainer={componentContainer}
          headingLevel={3}
        />
      </div>
    </section>
  )
}
