'use client'

import { useEffect, useState } from 'react'

import { usePathname } from 'next/navigation'

import BrandLogo from '@component/BrandLogo'
import HeaderMenu from '@component/HeaderMenu'
import HeaderMenuLinks from '@component/HeaderMenuLinks'
import HeaderSearch from '@component/HeaderSearch'
import IconTwitter from '@component/IconTwitter'
import ButtonGithubStars from './ButtonGithubStars'

export default function Header() {
  const routerPathname = usePathname()

  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => setShowMenu(false), [routerPathname])

  const menuLinks = [
    {
      title: 'Components',
      href: '/components/',
      external: false,
    },
    {
      title: 'Terminal',
      href: '/terminal/',
      external: false,
    },
  ]
  const socialLinks = [
    {
      title: 'Twitter',
      href: 'https://twitter.com/ahmadbilaldev',
      external: true,
    },
    {
      title: 'GitHub',
      href: 'https://github.com/ahmadbilaldev/langui',
      external: true,
    },
  ]

  return (
    <header className="nav">
      <div className="container">
        <BrandLogo />

        <div className="nav__group">
          <HeaderMenuLinks
            menuLinks={menuLinks}
            currentPath={routerPathname}
            ulClass="nav__links"
          />
          <HeaderSearch />
          <ButtonGithubStars />
          <a
            href="https://twitter.com/ahmadbilaldev"
            rel="noreferrer"
            target="_blank"
            className="btn btn--quiet btn--nav btn--icon btn--star"
          >
            <span className="visually-hidden">Twitter</span>

            <IconTwitter />
          </a>
          <HeaderMenu
            showMenu={showMenu}
            handleSetShowMenu={setShowMenu}
            menuLinks={[...menuLinks, ...socialLinks]}
            currentPath={routerPathname}
          />
        </div>
      </div>
    </header>
  )
}
