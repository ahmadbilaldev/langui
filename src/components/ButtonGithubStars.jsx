'use client'
import { useState, useEffect } from 'react'
import IconGithub from './IconGithub'
import Link from 'next/link'

const fetchStars = async () => {
  const res = await fetch('https://api.github.com/repos/ahmadbilaldev/langui')
  const data = await res.json()
  if (!res.ok) {
    return null
  }
  return data.stargazers_count
}

export default function ButtonGithubStars() {
  const [starCount, setStarCount] = useState(null)

  useEffect(() => {
    fetchStars()
      .then(setStarCount)
      .catch(() => {})
  }, [])

  return (
    <Link
      href="https://github.com/ahmadbilaldev/langui"
      target="_blank"
      rel="noreferrer"
      className="btn btn--quiet btn--nav btn--star"
    >
      <IconGithub />
      Star
      {starCount && <span className="num">{starCount}</span>}
    </Link>
  )
}
