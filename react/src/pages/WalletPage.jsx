import { useEffect, useMemo } from 'react'
import DashboardLayout from '../components/DashboardLayout.jsx'
import walletTemplate from '../templates/wallet.html?raw'
import {
  extractAttribute,
  extractElementInnerHtml,
  parseHtml,
} from '../utils/templateExtract.js'

export default function WalletPage() {
  const doc = useMemo(() => parseHtml(walletTemplate), [])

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
    document.title = 'Wallet - CryptoVault'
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

