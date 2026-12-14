import Link from 'next/link'

export default function HeaderMenuLinks({
  menuLinks,
  navClass,
  ulClass,
  currentPath = '',
}) {
  return (
    <nav aria-label="Page Nav" className={navClass}>
      <ul className={ulClass}>
        {menuLinks.map((menuLink) => {
          const isCurrent =
            !menuLink.external &&
            `${currentPath}/`.startsWith(menuLink.href)

          return (
            <li key={menuLink.href}>
              <Link
                href={menuLink.href}
                className="nav-link"
                aria-current={isCurrent ? 'page' : undefined}
                {...(menuLink.external && {
                  target: '_blank',
                  rel: 'noreferrer',
                })}
              >
                {menuLink.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
