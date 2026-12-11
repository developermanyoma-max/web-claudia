import { useEffect, useState } from 'react'

export default function useActiveSection(ids) {
  const key = ids.join('|')
  const [active, setActive] = useState(ids[0] ?? 'inicio')

  useEffect(() => {
    const order = key.split('|')

    const update = () => {
      const marker = Math.min(window.innerHeight * 0.32, 220)
      let current = order[0]
      order.forEach((id) => {
        const section = document.getElementById(id)
        if (!section) return
        if (section.getBoundingClientRect().top <= marker) current = id
      })
      setActive((previous) => (previous === current ? previous : current))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key])

  return active
}
