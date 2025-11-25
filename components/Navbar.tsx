import Link from "next/link";
// import { Phone } from "lucide-react"; // Removed to avoid dependency

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4 text-center text-sm font-medium">
        <div className="container mx-auto flex justify-center items-center gap-2">
          <span>call us at</span>
          <a
            href="tel:07781100300"
            className="font-bold hover:text-blue-400 transition-colors"
          >
            0778 1100 300
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-black text-slate-800 tracking-tighter">
              LOGO
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link
              href="#about"
              className="hover:text-blue-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="#offers"
              className="hover:text-blue-600 transition-colors"
            >
              Offers
            </Link>
            <Link
              href="#contact"
              className="hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button (Placeholder) */}
          <button className="md:hidden p-2 text-slate-600">
            <span className="sr-only">Open menu</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
