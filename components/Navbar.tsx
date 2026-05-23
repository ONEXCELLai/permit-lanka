"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Permit Vehicles', href: '/vehicles' },
    { name: 'Process', href: '/process' },
    { name: 'Contact', href: '/contact' },
  ];

  // Logic: Home page එකේදී විතරයි transparent background එක ඕනේ. අනිත් pages වලදී solid වෙන්න ඕනේ.
  const isHomePage = pathname === '/';
  const forceSolidNav = !isHomePage || isScrolled;

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 px-6 md:px-16 ${forceSolidNav ? 'py-4 bg-white/95 backdrop-blur-md shadow-lg border-b border-permit-silver' : 'py-6 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          
          <Link href="/" className={`text-xl md:text-2xl font-heading font-bold tracking-wide flex items-center gap-2 z-50 ${forceSolidNav ? 'text-permit-navy' : 'text-white'}`}>
            <i className="fa-solid fa-file-shield text-permit-accent"></i>
            PERMIT LANKA
          </Link>
          
          <div className="hidden md:flex space-x-10 text-sm tracking-wide font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`transition-colors py-1 ${forceSolidNav ? 'text-permit-navy hover:text-permit-accent' : 'text-white hover:text-blue-200'} ${pathname === link.href ? 'border-b-2 border-permit-accent' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`md:hidden text-2xl focus:outline-none z-50 ${forceSolidNav ? 'text-permit-navy' : 'text-white'}`}>
            <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark text-permit-navy' : 'fa-bars'}`}></i>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ type: "tween" }}
            className="fixed inset-0 z-40 bg-white flex flex-col justify-center items-center md:hidden"
          >
            <div className="flex flex-col items-center space-y-8 w-full px-6">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-heading font-semibold hover:text-permit-accent ${pathname === link.href ? 'text-permit-accent' : 'text-permit-navy'}`}>
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}