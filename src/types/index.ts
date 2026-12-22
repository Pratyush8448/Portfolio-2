export type Category = 'ai' | 'ml' | 'web' | 'devops'

export interface Project {
  slug: string
  title: string
  category: Category
  summary: string
  tech: string[]
  code: string
  demo?: string
  note?: string
  featured?: boolean
  problem?: string
  approach?: string
  result?: string
}

export interface TimelineItem { title: string; place: string; period: string }
export interface Certificate { title: string; issuer: string; period: string }
export interface SkillGroup { name: string; skills: string[] }