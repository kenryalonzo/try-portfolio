'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useWindowScroll } from 'react-use';

const navItems = ['Présentation', 'Projets', 'Philosophie', 'Contact'];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { y: scrollY } = useWindowScroll();
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (scrollY === 0) {
      setIsVisible(true);
      // Navbar compacte en haut
      gsap.to(containerRef.current, {
        width: 'auto',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        duration: 0.6,
        ease: 'power3.inOut',
      });
    } else if (scrollY > lastScrollY && scrollY > 100) {
      setIsVisible(false);
    } else if (scrollY < lastScrollY) {
      setIsVisible(true);
      // Navbar étendue au scroll
      gsap.to(containerRef.current, {
        width: '100%',
        paddingLeft: '2rem',
        paddingRight: '2rem',
        duration: 0.6,
        ease: 'power3.inOut',
      });
    }
    setLastScrollY(scrollY);
  }, [scrollY, lastScrollY]);

  useEffect(() => {
    if (navRef.current) {
      gsap.to(navRef.current, {
        y: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0,
        duration: 0.4,
        ease: 'power2.inOut',
      });
    }
  }, [isVisible]);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed inset-x-0 top-0 z-[100] h-16 sm:h-20"
      >
        <div className="relative mx-auto h-full">
          {/* Backdrop avec expansion */}
          <div 
            ref={containerRef}
            className="absolute inset-0 mx-auto h-full w-auto max-w-7xl rounded-none border-b border-neon-blue-base/10 bg-dark-base/80 backdrop-blur-2xl transition-all duration-700 sm:rounded-2xl sm:border sm:border-neon-blue-base/10 sm:bg-dark-elevated/40 sm:backdrop-blur-xl sm:mt-4"
            style={{ 
              width: scrollY === 0 ? 'auto' : 'calc(100% - 2rem)',
              left: scrollY === 0 ? 'auto' : '1rem',
              right: scrollY === 0 ? 'auto' : '1rem',
            }}
          />
          
          {/* Contenu */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-8">
            {/* Logo */}
            <a
              href="#"
              className="relative z-20 text-base font-medium tracking-tight text-neon-blue-light transition-colors hover:text-neon-blue-base sm:text-lg"
            >
              Portfolio
            </a>

            {/* Navigation desktop */}
            <div className="relative z-20 hidden items-center gap-8 md:flex">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className="relative text-xs font-medium uppercase tracking-[0.15em] text-neon-silver-base transition-colors duration-300 hover:text-neon-blue-light sm:text-sm"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-neon-blue-base transition-all duration-300 hover:w-full" />
                </a>
              ))}
            </div>

            {/* Bouton menu mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative z-20 flex flex-col gap-1.5 p-2 md:hidden"
              aria-label="Menu"
            >
              <span
                className={`h-0.5 w-5 rounded-full bg-neon-blue-light transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`h-0.5 w-5 rounded-full bg-neon-blue-light transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`h-0.5 w-5 rounded-full bg-neon-blue-light transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Menu mobile */}
      <div
        className={`fixed inset-x-0 top-16 z-[90] overflow-hidden transition-all duration-500 md:hidden ${
          isMenuOpen
            ? 'max-h-screen opacity-100'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 mt-2 rounded-xl border border-neon-blue-base/10 bg-dark-elevated/95 backdrop-blur-xl p-6">
          <div className="flex flex-col gap-3">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 text-sm font-medium uppercase tracking-wider text-neon-silver-base transition-colors duration-300 hover:text-neon-blue-light"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
