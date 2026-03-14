import type { Skill } from '@/types'

export const skills: Skill[] = [
  // Core Frontend
  { name: 'React.js',    category: 'Core Frontend' },
  { name: 'Next.js',     category: 'Core Frontend' },
  { name: 'TypeScript',  category: 'Core Frontend' },
  { name: 'JavaScript',  category: 'Core Frontend' },
  { name: 'Redux',       category: 'Core Frontend' },
  { name: 'HTML5',       category: 'Core Frontend' },
  { name: 'CSS3',        category: 'Core Frontend' },

  // Styling
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'SCSS',         category: 'Styling' },
  { name: 'Bootstrap',    category: 'Styling' },

  // Backend / Other
  { name: 'Node.js', category: 'Backend/Other' },
  { name: 'Python',  category: 'Backend/Other' },
  { name: 'PHP',     category: 'Backend/Other' },

  // Tools
  { name: 'Git/GitHub', category: 'Tools' },
  { name: 'Docker',     category: 'Tools' },
  { name: 'Jira',       category: 'Tools' },
  { name: 'Swagger',    category: 'Tools' },
  { name: 'Postman',    category: 'Tools' },
]

export const skillCategories = [
  'Core Frontend',
  'Styling',
  'Backend/Other',
  'Tools',
] as const

export type SkillCategory = (typeof skillCategories)[number]
