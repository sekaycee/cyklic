import { Outlet } from "react-router"

import Header from "../components/header"
import Footer from "../components/footer"

const Layout = () => {
  // const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // Prevent scrolling when menu is open
  /* useEffect(() => {
    if (isMenuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
  }, [isMenuOpen]) */

  return (
    <div className="min-h-screen text-slate-300 font-sans antialiased  bg-slate-900 transition-colors">
      {/* <MobileMenu isOpen={isMenuOpen} toggleMenu={() => setIsMenuOpen(false)} /> */}
        
      {/* Premium Translucent Header */}
      <Header></Header>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* 4-Col Footer */}
      <Footer></Footer>
    </div>
  )
}

export default Layout