'use client'
import { useState } from 'react'
import type { Dossier } from '@/lib/types'

const STATUS_STYLES: Record<string, { color: string; bg: string }> = {
  enacted:   { color: 'var(--status-enacted)',   bg: 'var(--status-enacted-bg)' },
  agreed:    { color: 'var(--status-agreed)',    bg: 'var(--status-agreed-bg)' },
  trilogue:  { color: 'var(--status-trilogue)',  bg: 'var(--status-trilogue-bg)' },
  council:   { color: 'var(--status-council)',   bg: 'var(--status-council-bg)' },
  proposed:  { color: 'var(--status-proposed)',  bg: 'var(--status-proposed-bg)' },
  announced: { color: 'var(--status-announced)', bg: 'var(--status-announced-bg)' },
}

const WHO_TAG_STYLES: Record<string, { border: string; color: string; bg: string }> = {
  'WHO':          { border: '#1a3a5c', color: '#1a3a5c', bg: '#e5eef7' },
  'ECDC':         { border: '#3d1a6b', color: '#3d1a6b', bg: '#f0ebf7' },
  'EMA':          { border: '#1a5c2a', color: '#1a5c2a', bg: '#e8f5eb' },
  'DG SANTE':     { border: '#7a5200', color: '#7a5200', bg: '#fdf3e0' },
  'Member States':{ border: '#9a8f7e', color: '#9a8f7e', bg: '#f5f2ec' },
}

interface Props {
  dossier: Dossier
  index: number
}

export default function DossierCard({ dossier: d, index }: Props) {
  const [expanded, setExpanded] = useState(false)
  const style = STATUS_STYLES[d.stage] ?? STATUS_STYLES.announced

  return (
    <article
      onClick={() => setExpanded(e => !e)}
      style={{
        background: '#fff',
        border: '1px solid var(--rule)',
        marginBottom: 12,
        cursor: 'pointer',
        transition: 'box-shadow 0.2s, transform 0.2s',
        boxShadow: expanded ? '4px 4px 0 var(--accent)' : undefined,
        transform: expanded ? 'translate(-2px,-2px)' : undefined,
        animation: `fadeInUp 0.4s ease ${index * 0.04}s both`,
      }}
      onMouseEnter={e => {
        if (!expanded) {
          (e.currentTarget as HTMLElement).style.boxShadow = '4px 4px 0 var(--rule)'
          ;(e.currentTarget as HTMLElement).style.transform = 'translate(-2px,-2px)'
        }
      }}
      onMouseLeave={e => {
        if (!expanded) {
          (e.currentTarget as HTMLElement).style.boxShadow = ''
          ;(e.currentTarget as HTMLElement).style.transform = ''
        }
      }}
    >
      {/* Header */}
      <div style={{
        padding: '1.25rem 1.5rem',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: '1rem',
        alignItems: 'start',
      }}>
        {/* Status col */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, paddingTop: 2 }}>
          <span style={{
            fontFamily: 'var(--mono)',
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: '3px 8px',
            border: `1px solid ${style.color}`,
            color: style.color,
            background: style.bg,
            whiteSpace: 'nowrap',
          }}>
            {d.stageLabel}
          </span>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: d.priority === 'high' ? '#8b1a1a' : d.priority === 'medium' ? '#7a5200' : '#9a8f7e',
          }} />
        </div>

        {/* Body */}
        <div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 4 }}>
            {d.ref}
          </div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--ink)', lineHeight: 1.3, marginBottom: 6 }}>
            {d.title}
          </div>
          <div style={{ fontSize: 12, color: '#5a5040', lineHeight: 1.55 }}>
            {d.lead}
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: 8, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)' }}>📁 {d.domain}</span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)' }}>📅 Proposed: {d.proposedDate}</span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)' }}>✓ {d.enactedDate}</span>
          </div>
        </div>

        {/* Right */}
        <div style={{ textAlign: 'right', minWidth: 140, flexShrink: 0 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', marginBottom: 8 }}>
            {d.publishedDate}
          </div>
          <div style={{
            fontFamily: 'var(--mono)', fontSize: 9, padding: '3px 8px',
            background: 'var(--cream)', color: 'var(--muted)',
            border: '1px solid var(--rule)', display: 'inline-block', marginBottom: 6,
          }}>
            Impact: {d.impactLevel}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '3px', marginTop: 8 }}>
            {d.who.map(w => {
              const ts = WHO_TAG_STYLES[w] ?? WHO_TAG_STYLES['Member States']
              return (
                <span key={w} style={{
                  fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.08em',
                  padding: '2px 7px', border: `1px solid ${ts.border}`,
                  color: ts.color, background: ts.bg,
                }}>
                  {w}
                </span>
              )
            })}
          </div>
          <div style={{ marginTop: 8, fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)' }}>
            {expanded ? '▲ Collapse' : '▼ Expand'}
          </div>
        </div>
      </div>

      {/* Expanded */}
      {expanded && (
        <div
          style={{ borderTop: '1px solid var(--rule)', background: '#fcfaf7' }}
          onClick={e => e.stopPropagation()}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
            {/* Timeline */}
            <div style={{ padding: '1.25rem 1.5rem', borderRight: '1px solid var(--rule)' }}>
              <SectionTitle>Legislative Timeline</SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {d.timeline.map((step, si) => (
                  <div key={si} style={{ display: 'flex', gap: 10, paddingBottom: si < d.timeline.length - 1 ? 12 : 0 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                      <div style={{
                        width: 8, height: 8, borderRadius: '50%',
                        background: step.current ? 'var(--accent2)' : step.done ? 'var(--ink)' : '#fff',
                        border: `2px solid ${step.current ? 'var(--accent2)' : step.done ? 'var(--ink)' : 'var(--rule)'}`,
                        flexShrink: 0,
                      }} />
                      {si < d.timeline.length - 1 && (
                        <div style={{ width: 2, flex: 1, background: 'var(--rule)', minHeight: 14 }} />
                      )}
                    </div>
                    <div style={{ paddingTop: 0 }}>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)' }}>{step.date}</div>
                      <div style={{
                        fontSize: 11, lineHeight: 1.4, marginTop: 1,
                        color: step.current ? 'var(--accent2)' : 'var(--text)',
                        fontWeight: step.current ? 600 : 400,
                      }}>
                        {step.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Implications */}
            <div style={{ padding: '1.25rem 1.5rem', borderRight: '1px solid var(--rule)' }}>
              <SectionTitle>Policy Implications</SectionTitle>
              {d.implications.map((imp, ii) => (
                <div key={ii} style={{ display: 'flex', gap: 8, marginBottom: 10, fontSize: 11, lineHeight: 1.5, color: '#4a4030' }}>
                  <span style={{ flexShrink: 0, marginTop: 1 }}>{imp.icon}</span>
                  <span>{imp.text}</span>
                </div>
              ))}
            </div>

            {/* Actors */}
            <div style={{ padding: '1.25rem 1.5rem' }}>
              <SectionTitle>Key Actors & Relevance</SectionTitle>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px', marginBottom: 12 }}>
                {d.who.map(w => {
                  const ts = WHO_TAG_STYLES[w] ?? WHO_TAG_STYLES['Member States']
                  return (
                    <span key={w} style={{
                      fontFamily: 'var(--mono)', fontSize: 9, padding: '2px 7px',
                      border: `1px solid ${ts.border}`, color: ts.color, background: ts.bg,
                    }}>
                      {w}
                    </span>
                  )
                })}
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 6 }}>
                Primary relevance
              </div>
              <div style={{ fontSize: 11, color: 'var(--text)', lineHeight: 1.6 }}>{d.relevance}</div>

              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--rule)' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 6 }}>
                  Current Status
                </div>
                <div style={{ fontSize: 11, color: 'var(--text)', lineHeight: 1.6 }}>{d.publishedDate}</div>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--rule)' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 6 }}>
                  EUR-Lex Reference
                </div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--accent2)' }}>{d.ref}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontFamily: 'var(--mono)',
      fontSize: 9,
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      color: 'var(--muted)',
      marginBottom: 10,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
    }}>
      {children}
      <div style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
    </div>
  )
}
