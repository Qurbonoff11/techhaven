import { useEffect, useRef } from 'react'

export default function useClickOutside(ref, handler) {
  const latest = useRef(handler)
  useEffect(() => { latest.current = handler })
  useEffect(() => {
    const onDown = e => { if (ref.current && !ref.current.contains(e.target)) latest.current() }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [ref])
}
