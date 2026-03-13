import { useEffect, useMemo } from 'react'
import DashboardLayout from '../components/DashboardLayout.jsx'
import settingsTemplate from '../templates/settings.html?raw'
import {
  extractAttribute,
  extractElementInnerHtml,
  parseHtml,
} from '../utils/templateExtract.js'

export default function SettingsPage() {
  const doc = useMemo(() => parseHtml(settingsTemplate), [])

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
    document.title = 'Settings - CryptoVault'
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

