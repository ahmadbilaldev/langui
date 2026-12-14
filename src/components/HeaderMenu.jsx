import IconMenu from '@component/IconMenu'
import MenuLinks from '@component/HeaderMenuLinks'

export default function HeaderMenu({
  showMenu,
  handleSetShowMenu,
  menuLinks,
  currentPath,
}) {
  return (
    <div className="nav__menu">
      <button
        type="button"
        onClick={() => handleSetShowMenu(!showMenu)}
        aria-expanded={showMenu}
        className="btn btn--quiet btn--nav btn--icon"
      >
        <IconMenu />

        <span className="visually-hidden">Toggle menu</span>
      </button>

      {showMenu && (
        <MenuLinks
          menuLinks={menuLinks}
          currentPath={currentPath}
          navClass="nav__panel"
          ulClass="nav__panel-links"
        />
      )}
    </div>
  )
}
