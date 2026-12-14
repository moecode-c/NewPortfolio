import { useSyncExternalStore } from 'react'

// Phones, and tablets held upright, get the tall desk. Keep in step with the same query in desk.css.
const query = '(max-width: 640px), (max-width: 1000px) and (orientation: portrait)'

const subscribe = (done) => {
  const media = window.matchMedia(query)
  media.addEventListener('change', done)
  return () => media.removeEventListener('change', done)
}

export const useTall = () => useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
