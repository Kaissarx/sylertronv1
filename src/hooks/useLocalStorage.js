import { useState, useCallback } from 'react'

export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback(
    (value) => {
      const v = value instanceof Function ? value(stored) : value
      setStored(v)
      try {
        window.localStorage.setItem(key, JSON.stringify(v))
      } catch (e) {
        console.error(e)
      }
    },
    [key, stored]
  )

  return [stored, setValue]
}
