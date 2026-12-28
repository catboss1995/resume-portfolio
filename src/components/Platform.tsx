import { useState, type CSSProperties } from 'react'
import { board } from '../data/content'

const tones = ['yellow', 'pink', 'blue']

export function Platform() {
  const [outside, setOutside] = useState(false)
  return (
    <div className="platform" data-view={outside ? 'outside' : 'inside'}>
      <div className="platform__sheet" />
      <div className="platform__body">
        <div className="platform__bar">
          <strong>深耕計畫平台</strong>
          <div className="switch" role="group" aria-label="切換版本">
            <button type="button" aria-pressed={!outside} onClick={() => setOutside(false)}>部內</button>
            <button type="button" aria-pressed={outside} onClick={() => setOutside(true)}>部外</button>
          </div>
        </div>
        <div className="platform__cols">
          {board.map((col, c) => (
            <div className="platform__col" key={col.name}>
              <h3>{col.name}</h3>
              {col.entries.map((entry, r) => {
                const hidden = outside && entry.internal
                return (
                  <div className={`card tone-${tones[c]}`} key={entry.title} style={{ '--order': c + r * 1.6 } as CSSProperties}>
                    <div aria-hidden={hidden}>{entry.title}<small>{entry.meta}</small></div>
                    {entry.internal && <span className="card__cover" aria-hidden={!hidden}>僅部內可見</span>}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
        <p className="platform__note">示意畫面，姓名、分機與檔案都是虛構資料。</p>
      </div>
    </div>
  )
}
