import { useEffect, useState } from 'react'
import { Career } from './components/Career'
import { Contact } from './components/Contact'
import { Desk } from './components/Desk'
import { Works } from './components/Works'

export default function App() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      // 小幅晃動不算，避免導覽列閃爍
      if (Math.abs(scrollY - last) < 8) return
      setHidden(scrollY > last && scrollY > 120)
      last = scrollY
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className="nav" data-hidden={hidden} aria-label="主選單">
        <a href="#top">連璽臻</a>
        <span><a href="#work">作品</a><a href="#path">經歷</a><a href="#mail">聯絡</a></span>
      </nav>
      <Desk />
      <Works />
      <Career />
      <Contact />
    </>
  )
}
