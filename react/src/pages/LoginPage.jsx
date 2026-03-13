import { useEffect, useMemo } from 'react'
import loginTemplate from '../templates/login.html?raw'
import { parseHtml } from '../utils/templateExtract.js'

export default function LoginPage() {
  const doc = useMemo(() => parseHtml(loginTemplate), [])

  useEffect(() => {
    document.title = 'Login - CryptoVault'
    document.body.className = 'auth-page'
    return () => {
      document.body.className = ''
    }
  }, [])

  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: doc.body.innerHTML }}
    ></div>
  )
}

