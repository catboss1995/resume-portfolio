import { useEffect, useRef, useState } from 'react'
import { extensions, shots } from '../data/content'
import { prefersCalm } from '../lib/motion'
import { createWorksScene } from '../scenes/worksScene'

function Extensions() {
  const [front, setFront] = useState(0)
  const [headline, setHeadline] = useState<string[] | null>(null)
  const pick = (i: number) => {
    // 點最上面那張就換下一張
    const next = i === front ? (i + 1) % extensions.length : i
    setFront(next)
    setHeadline(extensions[next]?.headline ?? null)
  }
  return (
    <div className="work__inner">
      <div>
        <h2 aria-label="三個瀏覽器擴充">
          {headline
            ? headline.map((line, l) => (
                <span className="flip" key={line} aria-hidden="true">
                  {[...line].map((c, i) => (c === ' ' ? ' ' : <b key={i} style={{ animationDelay: `${l * 120 + i * 28}ms` }}>{c}</b>))}
                </span>
              ))
            : <>三個<br />瀏覽器擴充</>}
        </h2>
        <ul className="work__list">
          {extensions.map((x, i) => <li key={x.name} data-on={i === front}><strong>{x.name}</strong>{x.text}</li>)}
        </ul>
      </div>
      <div className="fan">
        {extensions.map((x, i) => (
          <button type="button" key={x.name} data-slot={(i - front + 3) % 3} onClick={() => pick(i)} aria-label={`看 ${x.name}`}><img src={x.image} alt="" /></button>
        ))}
      </div>
    </div>
  )
}

export function Works() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => (root.current ? createWorksScene(root.current, prefersCalm()) : undefined), [])
  return (
    <main id="work" ref={root}>
      <section className="work work--lumina">
        <div className="work__inner">
          <div>
            <h2 className="ink">靈光閣</h2>
            <p>給接案創作者的管理 App，排單、收款和交稿日放在同一本帳，介面、程式、官網和版本更新都是我做的。</p>
            <p>React、TypeScript、Vite，支援 Windows、Android 和網頁，有中英日韓四種語言，目前是 v5.3.2。</p>
          </div>
          <div className="window"><img src={shots.lumina} width="1288" height="884" alt="靈光閣財務畫面：接單總額、實收淨額、工時與待收款明細" /></div>
        </div>
      </section>
      <section className="work work--extensions"><Extensions /></section>
      <section className="work work--eloa">
        <div className="work__inner">
          <div>
            <h2 className="ink">ELOA<br />美容儀</h2>
            <p>前端職訓的團體專案，虛構品牌的購物網站，有產品頁、膚質檢測、會員和購物車，用 React、Vite、SCSS 做的。</p>
            <p><a href="https://catboss1995.github.io/eloa-project/"><b>打開 ELOA</b></a></p>
          </div>
          <div className="window"><img src={shots.eloa} width="1373" height="868" alt="ELOA 美容儀網站首頁" /></div>
        </div>
      </section>
    </main>
  )
}
