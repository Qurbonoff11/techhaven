import { useEffect, useReducer } from 'react'
import { readStorage, writeStorage } from '../utils/storage'

// useReducer + localStorage: boshlang'ich qiymat saqlangan joydan olinadi, har o'zgarishda yoziladi
export default function usePersistedReducer(key, reducer, initial) {
  const [state, dispatch] = useReducer(reducer, initial, init => readStorage(key, init))
  useEffect(() => { writeStorage(key, state) }, [key, state])
  return [state, dispatch]
}
