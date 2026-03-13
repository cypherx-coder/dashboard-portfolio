import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import MarketsPage from './pages/MarketsPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import TemplatemoPage from './pages/TemplatemoPage.jsx'
import WalletPage from './pages/WalletPage.jsx'

function ScriptReinit() {
  const location = useLocation()

  useEffect(() => {
    window.dispatchEvent(new Event('cryptovault:init'))
    if (typeof window.CryptoVaultInit === 'function') {
      window.CryptoVaultInit()
    }
  }, [location.pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScriptReinit />
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/index.html" element={<DashboardPage />} />
        <Route path="/markets.html" element={<MarketsPage />} />
        <Route path="/wallet.html" element={<WalletPage />} />
        <Route path="/settings.html" element={<SettingsPage />} />
        <Route path="/login.html" element={<LoginPage />} />
        <Route path="/templatemo.html" element={<TemplatemoPage />} />
        <Route path="*" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
