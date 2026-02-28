import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EU Health Policy Intelligence Tracker',
  description: 'Legislative pipeline, status tracker and WHO/ECDC implications for EU health policy — European Health Union, Pharma Package, EHDS, Critical Medicines Act and more.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
