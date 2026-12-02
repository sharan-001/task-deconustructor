import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LayoutGrid, Workflow } from 'lucide-react'
import './workspace.css'

function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="workspace-shell">
      <a className="skip-link" href="#workspace-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('workspace-content')?.focus()
      }}>Skip to content</a>
      <header className="workspace-header">
        <div className="workspace-frame workspace-header-inner">
          <Link to="/" className="workspace-brand">
            <span className="workspace-mark"><Workflow size={19} aria-hidden="true" /></span>
            FocusFlow<span className="workspace-brand-dot">.</span>
          </Link>
          <nav className="workspace-nav" aria-label="Main navigation">
            <Link to="/" aria-current={pathname !== '/dashboard' ? (pathname === '/' ? 'page' : 'location') : undefined}>
              Workspace
            </Link>
            <NavLink to="/dashboard">
              <LayoutGrid size={15} aria-hidden="true" /> Dashboard
            </NavLink>
          </nav>
        </div>
      </header>

      <main id="workspace-content" className="workspace-main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="workspace-footer">
        <div className="workspace-frame">
          <span>FocusFlow</span>
          <span>Made for one thing at a time.</span>
        </div>
      </footer>
    </div>
  )
}

export default Layout
