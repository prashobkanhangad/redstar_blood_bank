import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return 'Not recorded'
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return 'Not recorded'
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function getWhatsAppUrl(phone: string, name: string): string {
  const digits = phone.replace(/\D/g, '')
  const withCountry = digits.startsWith('91') ? digits : `91${digits}`
  const message = encodeURIComponent(
    `Hello ${name}, I found your profile on the Red Star Youth Center Blood Donor Directory. I need blood assistance. Are you available to donate?`
  )
  return `https://wa.me/${withCountry}?text=${message}`
}

export function getCallUrl(phone: string): string {
  return `tel:${phone.replace(/\s/g, '')}`
}
