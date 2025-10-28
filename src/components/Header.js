// components/Header.js
import Link from 'next/link';
import { Search, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    // Container div matching original HTML's max-w-7xl, px-4, mx-auto, pt-6, sticky top-4, z-50
    <div className="max-w-7xl sm:px-6 mx-auto px-4 pt-6 sticky top-4 z-50">
      {/* The actual header element with glass-like styling */}
      <header className="flex shadow-[0_8px_30px_rgba(0,0,0,0.35)] bg-white/5 border-white/10 border rounded-full pt-2 pr-4 pb-2 pl-4 backdrop-blur-md items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center">
          <span className="text-xl font-bold font-geist text-white">OwnaTrust Layer</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">Developers</Link>
          <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">Investors</Link>
          <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">How it works</Link>
          <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">Pricing</Link>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
              <a href="#" className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-neutral-900 bg-white hover:bg-indigo-100 rounded-full px-4 py-2 border border-white/10">
                <span className="font-geist">Submit Project</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
          <button className="inline-flex items-center justify-center rounded-full border border-white/10 text-neutral-200 hover:bg-white/10 w-8 h-8">
            <User size={16} />
          </button>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden inline-flex items-center justify-center rounded-full border border-white/10 text-neutral-200 hover:bg-white/10 w-8 h-8"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden py-4 border-t border-white/10 bg-white/5 backdrop-blur-md rounded-b-full mt-2">
          <div className="flex flex-col gap-3 px-4">
            <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">Developers</Link>
            <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">Investors</Link>
            <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">How it works</Link>
            <Link href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">Pricing</Link>
            <button className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist flex items-center gap-1">
              Sign in <Search size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;