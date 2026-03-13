import { useEffect, useMemo } from 'react'
import DashboardLayout from '../components/DashboardLayout.jsx'
import dashboardTemplate from '../templates/index.html?raw'
import {
  extractAttribute,
  extractElementInnerHtml,
  parseHtml,
} from '../utils/templateExtract.js'

export default function DashboardPage() {
  const doc = useMemo(() => parseHtml(dashboardTemplate), [])

  const sidebarInnerHtml = useMemo(
    () => extractElementInnerHtml(doc, 'aside.sidebar#sidebar'),
    [doc],
  )
  const mainInnerHtml = useMemo(
    () => extractElementInnerHtml(doc, 'main.main-content'),
    [doc],
  )
  const mobileMenuAriaLabel = useMemo(
    () => extractAttribute(doc, '#mobileMenuToggle', 'aria-label'),
    [doc],
  )

  useEffect(() => {
    document.title = 'Dashboard - CryptoVault'
    document.body.className = ''
  }, [])

  return (
    <DashboardLayout
      sidebarInnerHtml={sidebarInnerHtml}
      mainInnerHtml={mainInnerHtml}
      mobileMenuAriaLabel={mobileMenuAriaLabel || undefined}
      showMobileMenuAriaLabel={Boolean(mobileMenuAriaLabel)}
    />
  )
}

