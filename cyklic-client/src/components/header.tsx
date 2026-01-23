import { useEffect, useRef, useState } from "react"
import { Link } from "react-router"
import BikeFinder from "./finder"

const Header = () => {
  const [open, setOpen] = useState(false)
  const [finderOpen, setFinderOpen] = useState(false)
  const links = [
    { name: "eBikes", path: "/models" },
    { name: "Gear", path: "/accessories" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" }
  ]
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Keyboard handling (Escape to close)
  useEffect(() => {
    function handleKey(e: KeyboardEvent): void {
      if (e.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [])

  // Move focus into menu when opened
  useEffect(() => {
    if (open) {
      const firstItem = menuRef.current?.querySelector("a, button") as HTMLElement | null
      firstItem?.focus()
    }
  }, [open])

  return (
    <header>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className="fixed top-2 left-1/2 -translate-x-1/2 backdrop-blur-md 
          w-[98%] sm:max-w-xl bg-slate-800/90 shadow-lg transition-colors
          rounded-2xl pl-4 pr-2 py-2 z-50">
        <div className="flex items-center justify-between">

          {/* Logo / Brand */}
          <div className="text-lg font-semibold text-slate-800 dark:text-slate-200">
            <Link to="/"><img
              alt="Jovico World"
              src="/logo-white.svg"
              className="h-5"
            /></Link>
          </div>

          {/* Dropdown Button */}
          <div className="relative">
            <button
              ref={buttonRef}
              id="menu-button"
              aria-haspopup="true"
              aria-expanded={open}
              aria-controls="menu-dropdown"
              onClick={() => setOpen((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  setOpen((v) => !v)
                }
                if (e.key === "ArrowDown") {
                  e.preventDefault()
                  setOpen(true)
                }
              }}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium 
                rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none
                focus:ring-2 focus:ring-green-500 hover:bg-slate-900 transition">
              Menu
              <svg className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* DROPDOWN */}
          <div
            role="menu"
            ref={menuRef}
            id="menu-dropdown"
            aria-labelledby="menu-button"
            className={`absolute top-10 left-0 mt-3 backdrop-blur-md bg-slate-800/95 w-full rounded-xl shadow-lg overflow-hidden
              transition-all duration-300 ease-out ${open ? 'opacity-100 scale-100 max-h-96' : 'opacity-0 scale-95 max-h-0'}`}>
            {links.map((link) => (
              <Link to={link.path} role="menuitem" tabIndex={open ? 0 : -1} className="block px-4 py-3 text-sm text-slate-300 hover:bg-slate-900">{link.name}</Link>
            ))}
            <button
              onClick={() => { setFinderOpen(!finderOpen) }}
              role="menuitem"
              tabIndex={open ? 0 : -1}
              className="block w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-slate-900"
            >Bike Finder</button>
          </div>
        </div>
      </nav>
      {finderOpen && <BikeFinder isOpen={finderOpen} onClose={() => setFinderOpen(false)} />}
    </header>
  )
}

export default Header