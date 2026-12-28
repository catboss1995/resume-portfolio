import { useEffect, useRef, useState } from 'react'
import { papers, portraitPhoto, resumePdf } from '../data/content'
import { prefersCalm } from '../lib/motion'
import { createDeskScene } from '../scenes/deskScene'
import { Paper } from './Paper'
import { Platform } from './Platform'

export function Desk() {
  const root = useRef<HTMLElement>(null)
  const [live] = useState(() => !prefersCalm())
  useEffect(() => {
    if (live && root.current) return createDeskScene(root.current)
  }, [live])

  return (
    <header id="top" ref={root} className={live ? 'desk is-live' : 'desk'}>
      <div className="desk__stage">
        <div className="desk__field" />
        <div className="beat beat--open">
          <h1 className="display ink"><span className="rise"><b>一桌的紙，</b></span><span className="rise"><b>收成一個系統</b></span></h1>
          <p>我是連璽臻，做前端和介面設計，目前在新光醫院深耕計畫擔任行政研究助理。</p>
          <a className="button" href={resumePdf}>下載履歷 PDF</a>
        </div>
        {live && (
          <>
            <div className="beat beat--mess" aria-hidden="true"><p className="display"><span>名冊、公告、檔案</span><span>各在各的地方</span></p></div>
            <div className="beat beat--sort" aria-hidden="true"><p className="display ink">先分類，再對齊</p></div>
            <div className="beat beat--done">
              <h2>現在它是<br />一個平台</h2>
              <p>我為新光醫院深耕計畫做的內外網平台。按「部外」，只給同仁看的內容就會蓋起來。</p>
              <a className="button button--dark" href="#work">看其他作品</a>
            </div>
            {papers.filter((p) => p.kind !== 'photo').map((paper) => <Paper key={paper.text} paper={paper} />)}
          </>
        )}
        {!live && <img className="desk__portrait" src={portraitPhoto.src} alt={portraitPhoto.alt} />}
        <Platform />
        {live && papers.filter((p) => p.kind === 'photo').map((paper) => <Paper key={paper.text} paper={paper} />)}
        {live && <><div className="desk__light" /><button className="desk__skip" type="button">跳過動畫</button></>}
      </div>
    </header>
  )
}
