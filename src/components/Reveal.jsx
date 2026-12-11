import { useEffect, useRef } from 'react'

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      node.classList.add('is-visible')
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        node.classList.add('is-visible')
        observer.disconnect()
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    )

    observer.observe(node)
    const fallback = window.setTimeout(() => node.classList.add('is-visible'), 1400)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  const classes = className ? `reveal ${className}` : 'reveal'

  return (
    <Tag ref={ref} className={classes} style={{ '--delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}
