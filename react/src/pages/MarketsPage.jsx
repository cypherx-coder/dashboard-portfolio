import { useEffect, useMemo } from 'react'
import DashboardLayout from '../components/DashboardLayout.jsx'
import marketsTemplate from '../templates/markets.html?raw'
import {
  extractAttribute,
  extractElementInnerHtml,
  parseHtml,
} from '../utils/templateExtract.js'

export default function MarketsPage() {
  const doc = useMemo(() => parseHtml(marketsTemplate), [])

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
    document.title = 'Markets - CryptoVault'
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

