import { useEffect, useState } from 'react'

// Works like useState, but keeps the value after a page reload.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : JSON.parse(saved)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be blocked or full; the app still works without it.
    }
  }, [key, value])

  return [value, setValue]
}
