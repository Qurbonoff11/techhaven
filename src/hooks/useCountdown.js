import { useEffect, useRef, useState } from 'react'

export default function useCountdown(totalSeconds) {
  const endRef = useRef(Date.now() + totalSeconds * 1000)
  const [left, setLeft] = useState(totalSeconds)
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, Math.round((endRef.current - Date.now()) / 1000))), 1000)
    return () => clearInterval(t)
  }, [])
  return [
    { value: Math.floor(left / 86400), label: 'KUN' },
    { value: Math.floor(left / 3600) % 24, label: 'SOAT' },
    { value: Math.floor(left / 60) % 60, label: 'DAQ' },
    { value: left % 60, label: 'SON' },
  ]
}
