import Link from 'next/link'

export default function HeroFeatures() {
  return (
    <section className="pb-section-l pt-section">
      <div className="container split">
        <div className="head">
          <h2 id="features">Ready to use AI components</h2>
          <p className="lead">Pre-built, easy to integrate and reusable.</p>
          <Link href="/components" className="btn btn--quiet">
            Try the components
          </Link>
        </div>

        <ul className="rows">
          <li>
            <h3>Copy & Paste</h3>
            <p>
              Zero dependencies. Zero installations. Pick a component, copy it
              and paste it into your project.
            </p>
          </li>
          <li>
            <h3>Open Source</h3>
            <p>
              MIT licensed. Use LangUI components in both personal and
              commercial projects for free.{' '}
              <Link
                href="https://github.com/ahmadbilaldev/langui"
                target="_blank"
              >
                Star on GitHub
              </Link>
              .
            </p>
          </li>
          <li>
            <h3>Dark & Light Modes</h3>
            <p>
              All components support light and dark modes, designed to look
              their best in both.
            </p>
          </li>
          <li>
            <h3>Fully Responsive</h3>
            <p>
              Components are responsively designed to look great on any screen
              size.
            </p>
          </li>
          <li>
            <h3>Easy To Customize</h3>
            <p>
              A two color palette, slate and blue, is simple to swap for your
              brand colors.
            </p>
          </li>
          <li>
            <h3>Request Components</h3>
            <p>
              Got an idea? Send us your component requests on{' '}
              <Link
                href="https://github.com/ahmadbilaldev/langui/issues"
                target="_blank"
              >
                GitHub
              </Link>
              .
            </p>
          </li>
        </ul>
      </div>
    </section>
  )
}
