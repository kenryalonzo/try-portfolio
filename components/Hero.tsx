'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!heroRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Image
      if (imageRef.current) {
        tl.from(
          imageRef.current,
          {
            opacity: 0,
            scale: 0.9,
            duration: 1.2,
            ease: 'power2.out',
          },
          0.2
        );
      }

      // Titre
      if (titleRef.current) {
        const words = Array.from(titleRef.current.children);
        tl.from(
          words,
          {
            opacity: 0,
            y: 60,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
          },
          0.3
        );
      }

      // Sous-titre
      if (subtitleRef.current) {
        tl.from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 1,
          },
          0.8
        );
      }

      // Parallax au scroll
      gsap.to(containerRef.current, {
        y: -80,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-dark-base pt-16 sm:pt-24"
    >
      {/* Gradient orbs subtils */}
      <div className="absolute top-1/4 left-1/4 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue-base opacity-[0.08] blur-[80px] sm:h-[600px] sm:w-[600px] sm:blur-[100px]" />
      <div
        className="absolute bottom-1/4 right-1/4 h-[300px] w-[300px] translate-x-1/4 translate-y-1/4 rounded-full bg-neon-violet-base opacity-[0.08] blur-[70px] sm:h-[500px] sm:w-[500px] sm:blur-[90px]"
        style={{ animationDelay: '1s' }}
      />

      {/* Contenu principal */}
      <div
        ref={containerRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8"
      >
        {/* Photo de profil */}
        <div ref={imageRef} className="order-2 lg:order-1">
          <div className="group relative">
            <div className="absolute inset-0 rounded-full bg-neon-blue-base opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-20" />
            
            <div className="relative rounded-full border border-neon-blue-base/20 p-0.5 transition-all duration-500 group-hover:border-neon-blue-base/40">
              <div className="relative h-56 w-56 overflow-hidden rounded-full sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                <Image
                  src="/assets/images/profile.jpg"
                  alt="Photo de profil"
                  width={288}
                  height={288}
                  className="h-full w-full object-cover"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      const fallback = document.createElement('div');
                      fallback.className =
                        'flex h-full w-full items-center justify-center bg-gradient-to-br from-neon-blue-base/10 via-neon-violet-base/10 to-neon-blue-base/10';
                      fallback.innerHTML =
                        '<span class="text-xl sm:text-2xl font-medium text-neon-silver-base/40">Photo</span>';
                      target.parentElement.appendChild(fallback);
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-base/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Texte principal */}
        <div className="order-1 flex-1 text-center lg:order-2 lg:text-left">
          <h1
            ref={titleRef}
            className="mb-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            <span className="inline-block">Créateur</span>{' '}
            <span className="inline-block bg-gradient-to-r from-neon-blue-light to-neon-violet-light bg-clip-text text-transparent">
              d&apos;expériences
            </span>{' '}
            <span className="inline-block">digitales</span>
          </h1>

          <p
            ref={subtitleRef}
            className="mb-8 text-base font-light italic leading-relaxed text-neon-silver-base sm:mb-10 sm:text-lg md:text-xl"
          >
            L&apos;intelligence artificielle{' '}
            <span className="text-neon-violet-light font-normal">
              amplifie ma créativité
            </span>
            , elle ne la remplace pas.
          </p>

          {/* Boutons épurés */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4 lg:items-start">
            <a
              href="#présentation"
              className="group relative inline-flex items-center justify-center rounded-full border border-neon-blue-base/30 bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-neon-blue-light transition-all duration-300 hover:border-neon-blue-base hover:bg-neon-blue-base/5 sm:px-8 sm:py-3.5 sm:text-sm"
            >
              <span className="relative z-10">Découvrir</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-neon-silver-base/20 bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-neon-silver-base transition-all duration-300 hover:border-neon-silver-base/40 hover:text-neon-silver-light sm:px-8 sm:py-3.5 sm:text-sm"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Indicateur de scroll minimaliste */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-neon-silver-base/40">
            Scroll
          </span>
          <svg
            className="h-4 w-4 animate-bounce text-neon-blue-base/40 sm:h-5 sm:w-5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
