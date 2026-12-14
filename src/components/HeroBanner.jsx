import Link from 'next/link'

import BrandLogo from '@component/BrandLogo'
import HeroComponentsPreview from '@component/HeroComponentsPreview'

export default function HeroBanner({ frames }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__text">
          <BrandLogo withText={false} size={48} />
          <h1>Beautiful components for your AI projects</h1>
          <p className="lead">
            Free, open source Tailwind components you copy and paste into AI
            apps.
          </p>
          <div className="hero__actions">
            <Link href="/components" className="btn">
              Browse AI components
            </Link>
            <Link href="/terminal" className="btn btn--quiet">
              Terminal components
            </Link>
          </div>
          <p className="hero__terms">
            MIT licensed, no install. <a href="#features">What is included</a>
          </p>
        </div>

        <HeroComponentsPreview frames={frames} />
      </div>
    </section>
  )
}
