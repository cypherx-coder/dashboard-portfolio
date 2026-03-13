export function parseHtml(htmlString) {
  return new DOMParser().parseFromString(htmlString, 'text/html')
}

export function extractElementInnerHtml(doc, selector) {
  const el = doc.querySelector(selector)
  return el ? el.innerHTML : ''
}

export function extractElementOuterHtml(doc, selector) {
  const el = doc.querySelector(selector)
  return el ? el.outerHTML : ''
}

export function extractAttribute(doc, selector, attributeName) {
  const el = doc.querySelector(selector)
  return el ? el.getAttribute(attributeName) : null
}

