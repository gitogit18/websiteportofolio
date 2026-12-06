import { useEffect } from 'react'

function useScrollReveal(isCreative: boolean) {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(
      '.book-front [data-scroll-reveal]'
    )

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
          } else {
            entry.target.classList.remove('is-revealed')
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    revealElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [isCreative])
}

export default useScrollReveal
