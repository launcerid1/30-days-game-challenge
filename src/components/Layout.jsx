import { Link, useLocation } from 'react-router-dom'

function Layout({ children }) {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="layout">
      <nav className="layout__nav">
        <Link to="/" className="layout__brand">
          🎮 30 Days Game Challenge
        </Link>
        {!isHome && (
          <Link to="/" className="layout__back">
            ← Kembali
          </Link>
        )}
      </nav>
      <main className="layout__main">{children}</main>
      <footer className="layout__footer">
        <p>Made with ❤️ by launcerid1</p>
      </footer>
    </div>
  )
}

export default Layout
