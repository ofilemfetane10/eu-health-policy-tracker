'use client'
import { useState, useMemo } from 'react'
import DossierCard from './DossierCard'
import Sidebar from './Sidebar'
import type { Dossier, Signal, CalendarItem, Stage } from '@/lib/types'

const STAGES: { value: Stage | 'all'; label: string }[] = [
  { value: 'all',      label: 'All' },
  { value: 'enacted',  label: 'Enacted' },
  { value: 'agreed',   label: 'Agreed' },
  { value: 'trilogue', label: 'Trilogue' },
  { value: 'council',  label: 'Council Position' },
  { value: 'proposed', label: 'Proposed' },
  { value: 'announced',label: 'Announced' },
]

interface Props {
  dossiers: Dossier[]
  signals: Signal[]
  calendar: CalendarItem[]
}

export default function Tracker({ dossiers, signals, calendar }: Props) {
  const [filter, setFilter] = useState<Stage | 'all'>('all')
  const [query,  setQuery]  = useState('')

  const filtered = useMemo(() => {
    return dossiers.filter(d => {
      const matchStage  = filter === 'all' || d.stage === filter
      const q           = query.toLowerCase()
      const matchSearch = !q || d.title.toLowerCase().includes(q) || d.domain.toLowerCase().includes(q) || d.lead.toLowerCase().includes(q) || d.ref.toLowerCase().includes(q)
      return matchStage && matchSearch
    })
  }, [dossiers, filter, query])

  return (
    <>
      {/* Filter bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
      }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
          Filter by stage
        </span>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {STAGES.map(s => (
            <button
              key={s.value}
              onClick={() => setFilter(s.value)}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 10,
                letterSpacing: '0.06em',
                padding: '5px 12px',
                border: '1px solid var(--rule)',
                background: filter === s.value ? 'var(--ink)' : 'transparent',
                color: filter === s.value ? 'var(--page)' : 'var(--muted)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (filter !== s.value) { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)' } }}
              onMouseLeave={e => { if (filter !== s.value) { (e.currentTarget as HTMLElement).style.borderColor = 'var(--rule)'; (e.currentTarget as HTMLElement).style.color = 'var(--muted)' } }}
            >
              {s.label}
              {s.value === 'all' && ` (${dossiers.length})`}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, border: '1px solid var(--rule)', padding: '8px 12px', background: '#fff', maxWidth: 300, width: '100%' }}>
          <span style={{ color: 'var(--muted)', fontSize: 14, flexShrink: 0 }}>⌕</span>
          <input
            type="text"
            placeholder="Search dossiers..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color: 'var(--text)',
              background: 'transparent',
              width: '100%',
            }}
          />
        </div>
      </div>

      {/* Section rule */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: '1rem', borderBottom: '2px solid var(--ink)', paddingBottom: 8 }}>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 400, color: 'var(--ink)' }}>
          Active Legislative Dossiers
        </h2>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)' }}>
          {filtered.length} dossier{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
        <main>
          {filtered.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--muted)' }}>
              No dossiers match the current filters.
            </div>
          ) : (
            filtered.map((d, i) => (
              <DossierCard key={d.id} dossier={d} index={i} />
            ))
          )}
        </main>
        <Sidebar signals={signals} calendar={calendar} />
      </div>
    </>
  )
}
