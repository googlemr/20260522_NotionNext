import { useGlobal } from '@/lib/global'
import { useEffect, useState } from 'react'

/**
 * 跳转到网页顶部（同时兼容桌面端 #container-inner 与移动端 window 滚动）
 * @returns {JSX.Element}
 */
const JumpToTopButton = () => {
  const { locale } = useGlobal()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const container = document.getElementById('container-inner')

    const handleScroll = () => {
      const scrollY = Math.max(
        window.scrollY || window.pageYOffset || 0,
        container?.scrollTop || 0
      )
      setShow(scrollY > 200)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    container?.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      container?.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    const container = document.getElementById('container-inner')
    if (container && container.scrollTop > 0) {
      container.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type='button'
      title={locale.POST.TOP}
      aria-label={locale.POST.TOP}
      className={`${show ? 'opacity-100' : 'invisible opacity-0 pointer-events-none'} transition-all duration-300 flex items-center justify-center cursor-pointer bg-black h-10 w-10 bg-opacity-40 hover:bg-opacity-60 rounded-sm`}
      onClick={scrollToTop}>
      <i className='fas fa-angle-up text-white' />
    </button>
  )
}

export default JumpToTopButton
