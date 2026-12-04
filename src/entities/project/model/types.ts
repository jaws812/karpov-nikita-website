export interface ProjectType {
  type: string
  year: string
  title: string
  description: string[]
  tools: string[]
  note?: string
  links?: {
    label: string
    href: string
  }[]
}
