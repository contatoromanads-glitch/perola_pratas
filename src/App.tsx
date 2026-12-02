import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Index from '@/pages/Index'
import Links from '@/pages/Links'
import LpVip from '@/pages/LpVip'
import LpAtenPre from '@/pages/LpAtenPre'
import NotFound from '@/pages/NotFound'
import Termos from '@/pages/Termos'
import Privacidade from '@/pages/Privacidade'
import Adminterno from '@/pages/Adminterno'

const BASE_URL = 'https://perolapratas.com.br'

function getCanonicalPath(pathname: string): string {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  if (clean === '/lp') return '/'
  if (clean === '/home-legada') return '/institucional'
  if (clean === '/linkbio' || clean === '/link-bio') return '/links'
  return clean
}

function RouteSeoSync() {
  const { pathname } = useLocation()

  useEffect(() => {
    const cleanPath = getCanonicalPath(pathname)
    const isAdmin = cleanPath.startsWith('/adminterno')
    const canonicalUrl = `${BASE_URL}${cleanPath === '/' ? '/' : cleanPath}`

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonicalEl) {
      canonicalEl = document.createElement('link')
      canonicalEl.rel = 'canonical'
      document.head.appendChild(canonicalEl)
    }
    canonicalEl.href = canonicalUrl

    let robotsEl = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!robotsEl) {
      robotsEl = document.createElement('meta')
      robotsEl.name = 'robots'
      document.head.appendChild(robotsEl)
    }
    robotsEl.content = isAdmin
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  }, [pathname])

  return null
}

function LegacyRedirect() {
  const location = useLocation()
  return <Navigate to={`/${location.search}`} replace />
}

function NormalizeUrl({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  if (location.pathname !== location.pathname.toLowerCase()) {
    return <Navigate to={location.pathname.toLowerCase() + location.search + location.hash} replace />
  }
  return <>{children}</>
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteSeoSync />
      <NormalizeUrl>
        <Routes>
          <Route path="/" element={<LpVip />} />
          <Route path="/lp" element={<LpVip />} />
          <Route path="/home-legada" element={<Index />} />
          <Route path="/institucional" element={<Index />} />
          <Route path="/lpatenpre" element={<LpAtenPre />} />
          <Route path="/links" element={<Links />} />
          <Route path="/linkbio" element={<Links />} />
          <Route path="/link-bio" element={<Links />} />
          <Route path="/termos" element={<Termos />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/adminterno" element={<Adminterno />} />
          
          {/* Redirecionamentos de URLs legadas (WooCommerce) */}
          <Route path="/categoria-produto/*" element={<LegacyRedirect />} />
          <Route path="/product-category/*" element={<LegacyRedirect />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </NormalizeUrl>
    </BrowserRouter>
  )
}
