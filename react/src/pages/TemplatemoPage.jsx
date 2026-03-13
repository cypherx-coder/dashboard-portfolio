import { useEffect, useMemo } from 'react'
import templatemoTemplate from '../templates/templatemo.html?raw'
import {
  extractElementOuterHtml,
  parseHtml,
} from '../utils/templateExtract.js'

export default function TemplatemoPage() {
  const isStaticPage = window.__CV_STATIC_PAGE__ === 'templatemo'

  const doc = useMemo(
    () => (isStaticPage ? null : parseHtml(templatemoTemplate)),
    [isStaticPage],
  )
  const templatemoPageOuter = useMemo(() => {
    if (!doc) return ''
    return extractElementOuterHtml(doc, '.templatemo-page')
  }, [doc])

  useEffect(() => {
    document.title = 'TemplateMo - Free CSS Website Templates'
    document.body.className = ''
  }, [])

  if (isStaticPage) {
    return null
  }

  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: templatemoPageOuter }}
    ></div>
  )
}
