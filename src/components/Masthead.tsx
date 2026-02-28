'use client'

export default function Masthead({ totalDossiers }: { totalDossiers: number }) {
  const enacted = 5
  const inTrilogue = 3
  const nextWave = 'Q1–Q2'

  return (
    <>
      {/* Top bar */}
      <header style={{
        background: 'var(--ink)',
        borderBottom: '3px solid var(--accent2)',
        padding: '0 2.5rem',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div style={{
          maxWidth: 1440,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'space-between',
          minHeight: 72,
        }}>
          {/* Left: branding */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem 0' }}>
            <span style={{ fontSize: 28, lineHeight: 1 }}>🇪🇺</span>
            <div>
              <div style={{
                fontFamily: 'var(--serif)',
                fontSize: 22,
                letterSpacing: '-0.01em',
                color: '#fff',
                lineHeight: 1.1,
              }}>
                EU Health Policy Intelligence
              </div>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: 10,
                color: 'rgba(245,242,236,0.45)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginTop: 3,
              }}>
                Legislative Pipeline · Status Tracker · WHO / ECDC Implications
              </div>
            </div>
          </div>

          {/* Right: stats */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            fontFamily: 'var(--mono)',
            fontSize: 10,
            color: 'rgba(245,242,236,0.45)',
            letterSpacing: '0.08em',
          }}>
            {[
              { num: totalDossiers, label: 'Active Dossiers' },
              { num: inTrilogue, label: 'In Trilogue' },
              { num: enacted, label: 'Enacted 2025' },
              { num: nextWave, label: 'Next Wave' },
            ].map((s) => (
              <div key={s.label} style={{
                textAlign: 'center',
                padding: '0 1rem',
                borderLeft: '1px solid rgba(255,255,255,0.1)',
              }}>
                <span style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#fff',
                  display: 'block',
                  fontFamily: 'var(--sans)',
                  letterSpacing: '-0.02em',
                }}>
                  {s.num}
                </span>
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Dateline */}
      <div style={{
        background: 'var(--accent)',
        color: 'rgba(255,255,255,0.85)',
        padding: '7px 2.5rem',
        fontFamily: 'var(--mono)',
        fontSize: 10,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#7ec8ff',
              display: 'inline-block',
              animation: 'pulse 2s ease infinite',
            }} />
            LIVE
          </span>
          <span>UPDATED: 27 FEBRUARY 2026</span>
          <span>EUROPEAN HEALTH UNION · DG SANTE · EMA · ECDC · WHO EURO</span>
        </div>
        <span>SOURCE: EUR-LEX · EP LEGISLATIVE TRAIN · COUNCIL OF EU · COMMISSION WORK PROGRAMME</span>
      </div>

      {/* Alert strip */}
      <div style={{
        background: '#fdf3e0',
        borderTop: '1px solid #e8c870',
        borderBottom: '1px solid #e8c870',
        padding: '8px 2.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        overflow: 'hidden',
      }}>
        <div style={{
          fontFamily: 'var(--mono)',
          fontSize: 9,
          fontWeight: 500,
          letterSpacing: '0.15em',
          color: 'var(--amber)',
          whiteSpace: 'nowrap',
          border: '1px solid var(--amber)',
          padding: '3px 8px',
          flexShrink: 0,
        }}>
          PRIORITY ALERTS
        </div>
        <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {[
            '⚡ Pharma Package — Political agreement Dec 2025. Formal adoption expected Q2 2026.',
            '⚡ EHDS — Enacted Feb 2025 (Reg. 2025/327). Implementation acts deadline: March 2027.',
            '⚡ Critical Medicines Act — Council position agreed Dec 2025. Trilogues imminent.',
            '⚡ Biotech Act (Health) — Proposed Dec 16, 2025. €200M Safe Hearts package attached.',
          ].map((a, i) => (
            <span key={i} style={{
              fontSize: 11,
              color: '#5a4010',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}>
              {a}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
