
import { useState, useEffect } from 'react'
import { STORE_EVENT } from '../lib/localStore'

// Keeps a component in sync with data read from localStorage.
// `read` must be a stable (module-level) function.
export default function useLocalStore(read) {
  const [value, setValue] = useState(read)

  useEffect(() => {
    function sync() {
      setValue(read())
    }

    window.addEventListener('storage', sync)
    window.addEventListener(STORE_EVENT, sync)

    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener(STORE_EVENT, sync)
    }
  }, [read])

  return value
}
