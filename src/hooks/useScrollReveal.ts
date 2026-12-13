import { useEffect } from 'react'

function useScrollReveal(isCreative: boolean) {
  useEffect(() => {
    const activeFace = isCreative ? '.book-back' : '.book-front'
    const revealElements = document.querySelectorAll<HTMLElement>(
      `${activeFace} [data-scroll-reveal]`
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
        threshold: 0.16,
        rootMargin: '0px 0px -48px 0px',
      }
    )

    revealElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [isCreative])
}

export default useScrollReveal
