import { useEffect } from 'react'
import { BookCallProvider } from './context/BookCallContext.jsx'
import { track } from './utils/campaign.js'
import Router from './router/Router.jsx'
import { useRouter } from './router/useRouter.js'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Contact from './components/sections/Contact.jsx'
import HomePage from './pages/HomePage.jsx'
import ServicesIndex from './pages/ServicesIndex.jsx'
import ServicePage from './pages/ServicePage.jsx'
import IndustriesIndex from './pages/IndustriesIndex.jsx'
import SolutionsIndex from './pages/SolutionsIndex.jsx'
import CollectionPage from './pages/CollectionPage.jsx'
import CompanyPage from './pages/CompanyPage.jsx'
import WorkIndex from './pages/WorkIndex.jsx'
import NotFound from './pages/NotFound.jsx'
import { companyPages } from './content/company/index.js'
import { caseStudies } from './content/work/index.js'
import { SERVICES_BASE, slugFromPath } from './content/services/index.js'
import { industries } from './content/industries/index.js'
import { solutions } from './content/solutions/index.js'

/** Analytics hooks: a page_view per route, and phone / email clicks (see utils/campaign.js). */
function usePageView(path) {
  useEffect(() => {
    track('page_view', { page_path: path })
  }, [path])
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="tel:"], a[href^="mailto:"]')
      if (a) track('contact_click', { method: a.protocol === 'tel:' ? 'phone' : 'email' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}

/** Route table: path → page. Add new pages here. */
function Routes() {
  const { path } = useRouter()
  usePageView(path)
  if (path === '/') return <HomePage />
  if (path === SERVICES_BASE) return <ServicesIndex />
  if (path.startsWith(`${SERVICES_BASE}/`)) return <ServicePage key={path} slug={slugFromPath(path)} />
  if (path === industries.base) return <IndustriesIndex />
  if (path.startsWith(`${industries.base}/`)) return <CollectionPage key={path} collection={industries} slug={industries.slugFromPath(path)} name="Industries" kind="industry" />
  if (path === solutions.base) return <SolutionsIndex />
  if (path.startsWith(`${solutions.base}/`)) return <CollectionPage key={path} collection={solutions} slug={solutions.slugFromPath(path)} name="Solutions" kind="solution" />
  if (path === caseStudies.base) return <WorkIndex />
  if (path.startsWith(`${caseStudies.base}/`)) return <CollectionPage key={path} collection={caseStudies} slug={caseStudies.slugFromPath(path)} name="Work" kind="caseStudy" />
  const company = companyPages.get(path.replace(/\/+$/, ''))
  if (company) return <CompanyPage key={path} page={company} path={path.replace(/\/+$/, '')} />
  return <NotFound />
}

/** Shell shared by every page: navbar, page content, contact form + footer. */
export default function App() {
  return (
    <Router>
      <BookCallProvider>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Routes />
          <Contact />
        </main>
        <Footer />
      </BookCallProvider>
    </Router>
  )
}
