import { useEffect } from 'react'

// Sets the browser tab title and moves focus to the page heading,
// so screen reader users know the page changed.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} · FoodShare`
    document.querySelector('main h1')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [title])
}
