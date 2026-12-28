import { useEffect, useRef } from 'react'
import { email, leftovers, papers } from '../data/content'
import { prefersCalm } from '../lib/motion'
import { useReveal } from '../lib/useReveal'
import { createLooseScene } from '../scenes/looseScene'
import { Paper } from './Paper'

export function Contact() {
  const root = useRef<HTMLElement>(null), pile = useRef<HTMLDivElement>(null)
  useReveal(root, '.contact__name')
  useEffect(() => (pile.current ? createLooseScene(pile.current, prefersCalm()) : undefined), [])
  return (
    <footer id="mail" className="contact" ref={root}>
      <h2 className="display ink">有適合的案子，<br />歡迎推薦我</h2>
      <a className="contact__mail" href={`mailto:${email}`}>{email}</a>
      <p>台北市士林區 · <a href="https://github.com/catboss1995">GitHub</a></p>
      <div className="contact__pile" ref={pile}>
        <p>都收好了，謝謝你看到這裡</p>
        {leftovers.map(([index, left, top, turn]) => {
          const paper = papers[index]
          return paper && <Paper key={index} paper={paper} turn={turn} style={{ left: `calc(${left}% - 60px)`, top }} />
        })}
      </div>
      <div className="contact__name ink" aria-hidden="true"><b>連</b><b>璽</b><b>臻</b></div>
    </footer>
  )
}
