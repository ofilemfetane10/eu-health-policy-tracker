'use client'
import type { Signal, CalendarItem } from '@/lib/types'

const PIPELINE = [
  { label: 'Enacted',      count: 5, pct: 40, color: 'var(--status-enacted)' },
  { label: 'Agreed',       count: 2, pct: 17, color: 'var(--status-agreed)' },
  { label: 'Trilogue',     count: 3, pct: 25, color: 'var(--status-trilogue)' },
  { label: 'Council Pos.', count: 1, pct: 8,  color: 'var(--status-council)' },
  { label: 'Proposed',     count: 3, pct: 25, color: 'var(--status-proposed)' },
  { label: 'Announced',    count: 1, pct: 8,  color: 'var(--status-announced)' },
]

interface Props {
  signals: Signal[]
  calendar: CalendarItem[]
}

export default function Sidebar({ signals, calendar }: Props) {
  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Pipeline */}
      <Card title="Pipeline by Stage" meta="FEB 2026">
        {PIPELINE.map(p => (
          <div key={p.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ width: 90, fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', flexShrink: 0 }}>
              {p.label}
            </div>
            <div style={{ flex: 1, height: 18, background: 'var(--cream)', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${p.pct}%`,
                background: p.color,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 8,
                fontSize: 9,
                fontFamily: 'var(--mono)',
                color: '#fff',
                fontWeight: 500,
              }}>
                {p.count}
              </div>
            </div>
          </div>
        ))}
      </Card>

      {/* Calendar */}
      <Card title="Upcoming Deadlines" meta="NEXT 12 MONTHS">
        {calendar.map((item, i) => (
          <div key={i} style={{
            borderLeft: `3px solid ${item.urgency === 'urgent' ? 'var(--red)' : item.urgency === 'soon' ? 'var(--amber)' : 'var(--accent)'}`,
            padding: '8px 10px',
            marginBottom: 8,
            background: 'var(--cream)',
          }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 4 }}>
              {item.date}
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.3 }}>
              {item.title}
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', marginTop: 3 }}>
              {item.sub}
            </div>
          </div>
        ))}
      </Card>

      {/* Signals */}
      <Card title="Intelligence Signals" meta="RECENT">
        {signals.map((s, i) => (
          <div key={i} style={{
            borderBottom: i < signals.length - 1 ? '1px solid var(--warm)' : undefined,
            padding: '10px 0',
          }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent2)', marginBottom: 3 }}>
              {s.source}
            </div>
            <div style={{ fontSize: 11, lineHeight: 1.5, color: 'var(--text)' }}>{s.text}</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', marginTop: 3 }}>{s.implication}</div>
          </div>
        ))}
      </Card>
    </aside>
  )
}

function Card({ title, meta, children }: { title: string; meta: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--rule)', overflow: 'hidden' }}>
      <div style={{
        background: 'var(--ink)', color: '#fff', padding: '10px 1rem',
        fontFamily: 'var(--serif)', fontSize: 14, fontWeight: 400,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {title}
        <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>{meta}</span>
      </div>
      <div style={{ padding: '1rem' }}>{children}</div>
    </div>
  )
}
