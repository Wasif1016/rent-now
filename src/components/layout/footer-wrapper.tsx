'use client'

import { usePathname } from 'next/navigation'
import { SeoFooter } from '@/components/home/seo-footer'

export function FooterWrapper() {
  const pathname = usePathname()
  
  // Don't show footer on dashboard pages
  if (pathname.startsWith('/admin') || pathname.startsWith('/vendor') || pathname.startsWith('/customer')) {
    return null
  }
  
  return <SeoFooter />
}
