import { Outlet } from 'react-router-dom'
import TopStrip from './TopStrip.jsx'
import NavBar from './NavBar.jsx'
import Footer from './Footer.jsx'
import ScrollToTop from './ScrollToTop.jsx'

// Shared shell so every page has the same header and footer (consistent layout).
export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollToTop />
      <TopStrip />
      <NavBar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
