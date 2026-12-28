import { useRef } from 'react'
import { jobs, skills } from '../data/content'
import { useReveal } from '../lib/useReveal'

export function Career() {
  const root = useRef<HTMLElement>(null)
  useReveal(root, '.job')
  return (
    <section id="path" className="career" ref={root}>
      <h2 className="display ink">經歷</h2>
      <div className="career__jobs">
        {jobs.map((job, i) => (
          <div className={i ? 'job' : 'job job--now'} key={job.when}><span>{job.when}</span><strong><mark>{job.role}</mark></strong><span>{job.what}</span></div>
        ))}
      </div>
      <div className="career__skills">
        {skills.map((s) => <div key={s.name}><h3>{s.name}</h3>{s.items}</div>)}
      </div>
    </section>
  )
}
