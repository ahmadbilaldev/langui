export default function PreviewDark({ isDarkMode, handleSetIsDarkMode }) {
  const darkIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  )

  const lightIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  )

  return (
    <div className="seg" role="group" aria-label="Mode">
      <button
        type="button"
        onClick={() => handleSetIsDarkMode(!isDarkMode)}
        disabled={isDarkMode}
        aria-pressed={isDarkMode}
        aria-label="Dark"
      >
        {darkIcon}
      </button>
      <button
        type="button"
        onClick={() => handleSetIsDarkMode(!isDarkMode)}
        disabled={!isDarkMode}
        aria-pressed={!isDarkMode}
        aria-label="Light"
      >
        {lightIcon}
      </button>
    </div>
  )
}
