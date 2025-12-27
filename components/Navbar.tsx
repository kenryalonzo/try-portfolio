'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useWindowScroll } from 'react-use';

const navItems = ['Présentation', 'Projets', 'Philosophie', 'Contact'];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const { y: scrollY } = useWindowScroll();
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    if (scrollY === 0) {
      setIsVisible(true);
      navRef.current?.classList.remove('scrolled');
    } else if (scrollY > lastScrollY && scrollY > 100) {
      setIsVisible(false);
      navRef.current?.classList.add('scrolled');
    } else if (scrollY < lastScrollY) {
      setIsVisible(true);
      navRef.current?.classList.add('scrolled');
    }
    setLastScrollY(scrollY);
  }, [scrollY, lastScrollY]);

  useEffect(() => {
    if (navRef.current) {
      gsap.to(navRef.current, {
        y: isVisible ? 0 : -120,
        opacity: isVisible ? 1 : 0,
        duration: 0.5,
        ease: 'power3.inOut',
      });
    }
  }, [isVisible]);

  // Animation de l'underline suivant la souris
  const handleMouseMove = (e: React.MouseEvent, index: number) => {
    if (!underlineRef.current) return;
    const link = e.currentTarget as HTMLElement;
    const rect = link.getBoundingClientRect();
    
    gsap.to(underlineRef.current, {
      left: rect.left,
      width: rect.width,
      duration: 0.3,
      ease: 'power2.out',
    });
    
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <>
      <nav
        ref={navRef}
        className="navbar-modern fixed inset-x-0 top-0 z-50 h-20 transition-all duration-700 sm:inset-x-4 sm:top-4"
      >
        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Backdrop blur glassmorphism */}
          <div className="absolute inset-0 -z-10 rounded-2xl bg-dark-elevated/80 backdrop-blur-xl border border-neon-blue-base/10 transition-all duration-500" />
          
          {/* Glow effect au scroll */}
          <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-neon-blue-base/5 via-neon-violet-base/5 to-neon-blue-base/5 opacity-0 transition-opacity duration-500 scrolled:opacity-100" />
          
          {/* Logo avec effet hover */}
          <a
            href="#"
            className="group relative z-10 flex items-center gap-2 text-lg font-semibold tracking-tight"
          >
            <div className="relative">
              <span className="relative z-10 bg-gradient-to-r from-neon-blue-light to-neon-violet-light bg-clip-text text-transparent transition-all duration-300 group-hover:scale-110">
                Portfolio
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue-light to-neon-violet-light opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-50" />
            </div>
          </a>

          {/* Navigation desktop */}
          <div className="relative hidden items-center gap-1 md:flex">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase()}`}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={handleMouseLeave}
                className="group relative px-4 py-2 text-sm font-medium uppercase tracking-wider text-neon-silver-base transition-colors duration-300 hover:text-neon-blue-light"
              >
                <span className="relative z-10">{item}</span>
                
                {/* Hover effect individuel */}
                {hoveredIndex === index && (
                  <div className="absolute inset-0 rounded-lg bg-neon-blue-base/10 blur-sm" />
                )}
              </a>
            ))}
            
            {/* Underline animé */}
            <div
              ref={underlineRef}
              className="absolute bottom-0 h-0.5 rounded-full bg-gradient-to-r from-neon-blue-base to-neon-violet-base transition-all duration-300"
              style={{ width: '0', left: '0' }}
            />
          </div>

          {/* Bouton menu mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative z-10 flex flex-col gap-1.5 p-2 md:hidden"
            aria-label="Menu"
          >
            <span
              className={`h-0.5 w-6 rounded-full bg-neon-blue-light transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-neon-blue-light transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-neon-blue-light transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <div
        className={`fixed inset-x-0 top-20 z-40 overflow-hidden transition-all duration-500 md:hidden ${
          isMenuOpen
            ? 'max-h-screen opacity-100'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 rounded-2xl bg-dark-elevated/95 backdrop-blur-xl border border-neon-blue-base/10 p-6">
          <div className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="group relative px-4 py-3 text-sm font-medium uppercase tracking-wider text-neon-silver-base transition-all duration-300 hover:text-neon-blue-light hover:bg-neon-blue-base/10 rounded-lg"
              >
                <span className="relative z-10 flex items-center justify-between">
                  {item}
                  <svg
                    className="h-4 w-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-neon-blue-base/0 via-neon-blue-base/5 to-neon-blue-base/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
