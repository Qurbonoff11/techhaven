import { useEffect } from 'react'

export default function useScrollToTop(dep) {
  useEffect(() => { window.scrollTo(0, 0) }, [dep])
}
