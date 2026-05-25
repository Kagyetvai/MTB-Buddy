import { useState, useEffect, useCallback } from 'react'

export function useToast() {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)

  const show = useCallback((msg) => {
    setMessage(msg)
    setVisible(true)
  }, [])

  useEffect(() => {
    if (!visible) return
    const t = setTimeout(() => setVisible(false), 2400)
    return () => clearTimeout(t)
  }, [visible, message])

  return { show, message, visible }
}

export default function Toast({ message, visible }) {
  return (
    <div className={`toast${visible ? ' show' : ''}`}>
      {message}
    </div>
  )
}
