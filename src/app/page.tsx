import { DOSSIERS, SIGNALS, CALENDAR } from '@/lib/data'
import Masthead from '@/components/Masthead'
import Tracker from '@/components/Tracker'

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--page)' }}>
      <Masthead totalDossiers={DOSSIERS.length} />

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '2rem 2.5rem' }}>
        <Tracker dossiers={DOSSIERS} signals={SIGNALS} calendar={CALENDAR} />
      </div>

      <footer style={{ borderTop: '1px solid var(--rule)', padding: '1.5rem 2.5rem', background: 'var(--cream)', marginTop: '2rem' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)' }}>
          <div>Built by Ofile Mfetane · Health Policy Intelligence Suite · ofilemfetane.medium.com</div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {['EUR-Lex', 'EP Legislative Train', 'Council of the EU', 'European Commission Work Programme', 'EMA', 'DG SANTE'].map(s => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
