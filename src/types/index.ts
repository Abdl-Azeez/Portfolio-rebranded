// ─── Shared TypeScript Interfaces ────────────────────────────

export interface Project {
  id: string
  title: string
  year: number
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  imageUrl?: string
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  location: string
  bullets: string[]
}

export interface Skill {
  name: string
  category: string
}
