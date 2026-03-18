export interface NavItem {
  label: string
  href: string
}

export interface TabItem {
  id: string
  label: string
}

export interface CardItem {
  title: string
  description: string
  image?: string
  href?: string
  tag?: string
}

export interface ContactFormData {
  company: string
  name: string
  email: string
  phone?: string
  inquiry: string
  message: string
}

export interface ContactApiResponse {
  success: boolean
  message: string
}
