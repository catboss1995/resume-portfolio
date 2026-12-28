import type { CSSProperties } from 'react'
import { portraitPhoto, type PaperData } from '../data/content'

const Lines = ({ text }: { text: string }) => text.split('\n').map((line) => <span key={line}>{line}</span>)

export function Paper({ paper, style, turn }: { paper: PaperData; style?: CSSProperties; turn?: number }) {
  return (
    <div className={`paper paper--${paper.kind} tone-${paper.tone}`} style={style} data-turn={turn} aria-hidden={paper.kind !== 'photo'}>
      {paper.kind === 'photo' && <img src={portraitPhoto.src} alt={portraitPhoto.alt} />}
      <Lines text={paper.text} />
      {paper.seal && <b className="seal"><Lines text={paper.seal} /></b>}
      {paper.clip && (
        <svg className="clip" viewBox="0 0 19 52" fill="none" strokeLinecap="round">
          <path d="M14 14v24a5 5 0 0 1-10 0V9a4 4 0 0 1 11 0v31" stroke="#737986" strokeWidth="2.6" />
          <path d="M13.5 14v24a5 5 0 0 1-9.6 0V9a4 4 0 0 1 10.6-1" stroke="#f3f5fa" strokeWidth=".9" />
        </svg>
      )}
    </div>
  )
}
