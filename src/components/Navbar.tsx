import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

type NavbarProps = {
  onLoginClick?: () => void;
};

export default function Navbar({ onLoginClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass shadow-lg border-b border-white/30' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Primary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">💰</span>
            <span className={`text-xl font-semibold ${isScrolled ? 'text-blue-900' : 'text-blue-900'}`}>
              ExpenseFlow
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="#features" className={`px-2 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isScrolled ? 'text-blue-900 hover:text-blue-700' : 'text-blue-900 hover:text-blue-700'}`}>
              Features
            </a>
            <a href="#workflow" className={`px-2 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isScrolled ? 'text-blue-900 hover:text-blue-700' : 'text-blue-900 hover:text-blue-700'}`}>
              Workflow
            </a>
            <a href="#pricing" className={`px-2 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isScrolled ? 'text-blue-900 hover:text-blue-700' : 'text-blue-900 hover:text-blue-700'}`}>
              Pricing
            </a>
            <a href="#faq" className={`px-2 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isScrolled ? 'text-blue-900 hover:text-blue-700' : 'text-blue-900 hover:text-blue-700'}`}>
              FAQ
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button
              className={`px-4 py-2 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 ${isScrolled ? 'text-blue-900 hover:bg-blue-50' : 'text-blue-900 hover:bg-blue-50'}`}
              onClick={() => onLoginClick?.()}
            >
              Login
            </button>
            <button className="bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-elevated focus-visible:ring-2 focus-visible:ring-blue-500">
              Get Started Free
            </button>
          </div>

          <button
            className={`md:hidden p-2 rounded-md focus-visible:ring-2 focus-visible:ring-blue-500 ${isScrolled ? 'text-blue-900' : 'text-blue-900'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" className="block text-blue-900 hover:text-blue-700">Features</a>
            <a href="#workflow" className="block text-blue-900 hover:text-blue-700">Workflow</a>
            <a href="#pricing" className="block text-blue-900 hover:text-blue-700">Pricing</a>
            <a href="#faq" className="block text-blue-900 hover:text-blue-700">FAQ</a>
            <button className="w-full text-left text-blue-900 hover:text-blue-700" onClick={() => { setIsMobileMenuOpen(false); onLoginClick?.(); }}>Login</button>
            <button className="w-full bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold">
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

