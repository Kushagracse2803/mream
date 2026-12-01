import { useEffect } from 'react'

// Sets the page title and description for each route (helps SEO and browser tabs).
export default function useSEO(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | MREAM` : 'MetaRefine Engineering AM (MREAM)'
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.name = 'description'
        document.head.appendChild(tag)
      }
      tag.content = description
    }
  }, [title, description])
}
