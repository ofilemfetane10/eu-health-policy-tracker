import { NextResponse } from 'next/server'
import { DOSSIERS, SIGNALS, CALENDAR } from '@/lib/data'

export async function GET() {
  return NextResponse.json({ dossiers: DOSSIERS, signals: SIGNALS, calendar: CALENDAR })
}
