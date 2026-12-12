import type { ReactNode } from 'react'

export function SectionHead({
  index,
  label,
  title,
  lead,
  action,
  dark = false,
}: {
  index: string
  label: string
  title: ReactNode
  lead?: string
  action?: ReactNode
  dark?: boolean
}) {
  return (
    <div className={`section-head${dark ? ' section-head--dark' : ''}`}>
      <div className="section-head__meta">
        <span className="section-head__index">{index}</span>
        <span className="section-head__label">{label}</span>
        <span className="section-head__rule" aria-hidden="true" />
      </div>
      <div className="section-head__body">
        <h2 className="section-head__title">{title}</h2>
        {lead ? <p className="section-head__lead">{lead}</p> : null}
        {action ? <div className="section-head__action">{action}</div> : null}
      </div>
    </div>
  )
}
