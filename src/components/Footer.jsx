import BrandLogo from '@component/BrandLogo'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="colophon">
          <BrandLogo />
          <p>
            Beautifully crafted Tailwind components for your AI projects.
            <br />
            by{' '}
            <Link href="https://ahmadbilal.dev" target="_blank">
              Ahmad Bilal
            </Link>
          </p>
        </div>

        <ul className="footer__links">
          <li>
            <Link href="/components">Components</Link>
          </li>
          <li>
            <Link href="/terminal">Terminal</Link>
          </li>
          <li>
            <Link href="https://github.com/ahmadbilaldev/langui" target="_blank">
              GitHub
            </Link>
          </li>
          <li>
            <Link href="https://twitter.com/ahmadbilaldev" target="_blank">
              Twitter
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
