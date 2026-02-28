export type Stage =
  | 'enacted'
  | 'agreed'
  | 'trilogue'
  | 'council'
  | 'proposed'
  | 'announced'

export type Priority = 'high' | 'medium' | 'low'
export type ImpactLevel = 'Transformative' | 'High' | 'Moderate' | 'Structural' | 'Operational' | 'Strategic'
export type WhoTag = 'WHO' | 'ECDC' | 'EMA' | 'DG SANTE' | 'Member States'

export interface TimelineStep {
  date: string
  label: string
  done: boolean
  current?: boolean
}

export interface Implication {
  icon: string
  text: string
}

export interface Dossier {
  id: string
  ref: string
  title: string
  lead: string
  stage: Stage
  stageLabel: string
  priority: Priority
  domain: string
  proposedDate: string
  enactedDate: string
  publishedDate: string
  relevance: string
  impactLevel: ImpactLevel
  who: WhoTag[]
  timeline: TimelineStep[]
  implications: Implication[]
}

export interface Signal {
  source: string
  date: string
  text: string
  implication: string
}

export interface CalendarItem {
  date: string
  title: string
  sub: string
  urgency: 'urgent' | 'soon' | 'planned'
}
