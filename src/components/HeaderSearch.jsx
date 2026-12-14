import { useEffect, useRef, useState } from 'react'

import { usePathname } from 'next/navigation'

import Link from 'next/link'

import { useClickAway, useDebounce } from 'react-use'

export default function HeaderSearch() {
  const routerPathname = usePathname()

  const refDropdown = useRef(null)

  const [showDropdown, setShowDropdown] = useState(false)
  const [initialResults, setInitialResults] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchQueryDebounced, setSearchQueryDebounced] = useState('')
  const [searchResults, setSearchResults] = useState([])

  useEffect(() => {
    const getSearchResults = async () => {
      const searchResults = await fetchSearchResults()
      const sortedSearchResults = searchResults.sort((resultA, resultB) =>
        resultA.title.localeCompare(resultB.title)
      )

      setSearchResults(sortedSearchResults)
      setInitialResults(sortedSearchResults)
    }

    getSearchResults()

    return () => {}
  }, [])

  useEffect(() => {
    if (!searchQuery) {
      setSearchResults(initialResults)

      return
    }

    const filteredResults = initialResults.filter(function (initialResult) {
      const { title: initialTitle } = initialResult

      return initialTitle.toLowerCase().includes(searchQuery.toLowerCase())
    })

    setSearchResults(filteredResults)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQueryDebounced])

  useEffect(() => {
    setSearchQuery('')
    setShowDropdown(false)
  }, [routerPathname])

  useClickAway(refDropdown, () => setShowDropdown(false))

  useDebounce(() => setSearchQueryDebounced(searchQuery), 500, [searchQuery])

  async function fetchSearchResults() {
    const searchResults = await fetch('/api/search')
    const searchJson = await searchResults.json()

    return searchJson
  }

  return (
    <div ref={refDropdown} className="nav__search">
      <form role="search" className="field-wrap">
        <label htmlFor="SiteSearch" className="visually-hidden">
          Search
        </label>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
          <path d="M21 21l-6 -6"></path>
        </svg>
        <input
          type="text"
          onInput={(e) => setSearchQuery(e.currentTarget.value)}
          onFocus={() => setShowDropdown(true)}
          value={searchQuery}
          placeholder="Search"
          id="SiteSearch"
          autoComplete="off"
          className="field"
        />
        <button tabIndex={-1} className="visually-hidden">
          Submit
        </button>
      </form>

      {showDropdown && (
        <div className="menu">
          {!!searchResults.length ? (
            <ul className="menu__list">
              {searchResults.map((searchResult) => (
                <li key={searchResult.id}>
                  <Link
                    href={`/${searchResult.category.slug}/${searchResult.slug}`}
                    className="menu__item"
                  >
                    <span>{searchResult.title}</span>

                    <small>{searchResult.category.title}</small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="menu__empty">No results found</p>
          )}
        </div>
      )}
    </div>
  )
}
