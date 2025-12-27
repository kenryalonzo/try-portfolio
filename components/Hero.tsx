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
  const ctaRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Effet de curseur personnalisé
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useGSAP(
    () => {
      if (!heroRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Particules animées
      if (particlesRef.current) {
        const particles = Array.from(particlesRef.current.children);
        particles.forEach((particle, i) => {
          gsap.to(particle, {
            y: () => Math.random() * 200 - 100,
            x: () => Math.random() * 200 - 100,
            opacity: () => Math.random() * 0.4 + 0.1,
            duration: () => Math.random() * 4 + 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.1,
          });
        });
      }

      // Image avec effet de révélation
      if (imageRef.current) {
        tl.from(
          imageRef.current,
          {
            opacity: 0,
            scale: 0.85,
            rotation: -8,
            duration: 1.5,
            ease: 'back.out(1.7)',
          },
          0.2
        );
      }

      // Titre - mots qui apparaissent séquentiellement
      if (titleRef.current) {
        const words = Array.from(titleRef.current.children);
        tl.from(
          words,
          {
            opacity: 0,
            y: 100,
            rotationX: -90,
            transformOrigin: '50% 50% -50',
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
          },
          0.4
        );
      }

      // Sous-titre
      if (subtitleRef.current) {
        tl.from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 1.2,
          },
          1
        );
      }

      // CTA
      if (ctaRef.current) {
        tl.from(
          ctaRef.current,
          {
            opacity: 0,
            scale: 0.9,
            y: 20,
            duration: 1,
            ease: 'back.out(1.4)',
          },
          1.5
        );
      }

      // Parallax au scroll
      gsap.to(containerRef.current, {
        y: -100,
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
    <>
      {/* Curseur personnalisé - optionnel, commenté pour l'instant */}
      {/* <div
        ref={cursorRef}
        className="pointer-events-none fixed z-50 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-neon-blue-base mix-blend-difference transition-all duration-300 lg:block"
      /> */}

      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-dark-base pt-20 sm:pt-24"
      >
        {/* Particules animées */}
        <div ref={particlesRef} className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-neon-blue-base"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.2,
              }}
            />
          ))}
        </div>

        {/* Gradient orbs modernes */}
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue-base opacity-10 blur-[100px] animate-pulse sm:h-[700px] sm:w-[700px] sm:blur-[120px]" />
        <div
          className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] translate-x-1/4 translate-y-1/4 rounded-full bg-neon-violet-base opacity-10 blur-[90px] animate-pulse sm:h-[600px] sm:w-[600px] sm:blur-[110px]"
          style={{ animationDelay: '1s', animationDuration: '4s' }}
        />

        {/* Grille moderne */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(107,212,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(107,212,255,0.04)_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem]" />

        {/* Lignes courbes SVG */}
        <svg className="absolute inset-0 h-full w-full opacity-10">
          <path
            d="M0,400 Q400,200 800,400 T1600,400"
            stroke="rgba(107, 212, 255, 0.15)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M0,600 Q600,300 1200,600 T2400,600"
            stroke="rgba(139, 92, 246, 0.15)"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        {/* Contenu principal */}
        <div
          ref={containerRef}
          className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8"
        >
          {/* Photo de profil - Responsive */}
          <div ref={imageRef} className="relative order-2 lg:order-1">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-neon-blue-base opacity-20 blur-3xl animate-pulse" />

            {/* Cadre moderne avec bordure animée */}
            <div className="group relative rounded-full border-2 border-neon-blue-base/30 p-1 transition-all duration-500 hover:border-neon-blue-base/60 hover:scale-105">
              <div className="relative h-64 w-64 overflow-hidden rounded-full sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                {/* Image avec fallback */}
                <Image
                  src="/assets/images/profile.jpg"
                  alt="Photo de profil"
                  width={320}
                  height={320}
                  className="h-full w-full object-cover"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      const fallback = document.createElement('div');
                      fallback.className =
                        'flex h-full w-full items-center justify-center bg-gradient-to-br from-neon-blue-base/20 via-neon-violet-base/20 to-neon-blue-base/20';
                      fallback.innerHTML =
                        '<span class="text-2xl sm:text-3xl font-bold text-neon-silver-base/50">Photo</span>';
                      target.parentElement.appendChild(fallback);
                    }
                  }}
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-base/70 via-transparent to-transparent" />

                {/* Reflet animé */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-1000 group-hover:opacity-100" />
              </div>

              {/* Badge de statut */}
              <div className="absolute bottom-2 right-2 flex h-3 w-3 items-center justify-center rounded-full bg-neon-blue-base glow-blue sm:bottom-4 sm:right-4 sm:h-4 sm:w-4">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-white sm:h-2 sm:w-2" />
              </div>
            </div>

            {/* Éléments décoratifs */}
            <div className="absolute -top-3 -right-3 h-16 w-16 rounded-full border border-neon-violet-base/30 bg-neon-violet-base/10 blur-sm animate-pulse sm:-top-4 sm:-right-4 sm:h-20 sm:w-20" />
            <div
              className="absolute -bottom-4 -left-4 h-12 w-12 rounded-full border border-neon-blue-base/30 bg-neon-blue-base/10 blur-sm animate-pulse sm:-bottom-6 sm:-left-6 sm:h-16 sm:w-16"
              style={{ animationDelay: '0.5s' }}
            />
          </div>

          {/* Texte principal - Responsive */}
          <div className="order-1 flex-1 text-center lg:order-2 lg:text-left">
            <h1
              ref={titleRef}
              className="mb-4 font-display text-4xl font-black uppercase leading-[0.9] tracking-tight text-foreground sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
              style={{ perspective: '1000px' }}
            >
              <span className="inline-block">Créateur</span>{' '}
              <span className="inline-block bg-gradient-to-r from-neon-blue-light to-neon-violet-light bg-clip-text text-transparent">
                d&apos;expériences
              </span>{' '}
              <span className="inline-block">digitales</span>
            </h1>

            <p
              ref={subtitleRef}
              className="mb-6 text-base font-light italic leading-relaxed text-neon-silver-base sm:mb-8 sm:text-lg md:text-xl"
            >
              L&apos;intelligence artificielle{' '}
              <span className="text-neon-violet-light font-medium">
                amplifie ma créativité
              </span>
              , elle ne la remplace pas.
            </p>

            {/* CTA - Responsive */}
            <div
              ref={ctaRef}
              className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4 lg:items-start"
            >
              <a
                href="#présentation"
                className="group relative w-full overflow-hidden rounded-full border border-neon-blue-base/50 bg-neon-blue-base/10 px-6 py-3 text-sm font-medium uppercase tracking-wider text-neon-blue-light backdrop-blur-sm transition-all duration-300 hover:border-neon-blue-base hover:bg-neon-blue-base/20 hover:glow-blue sm:w-auto sm:px-8 sm:py-4"
              >
                <span className="relative z-10">Découvrir</span>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-neon-blue-base/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </a>

              <a
                href="#contact"
                className="w-full rounded-full border border-neon-silver-base/30 bg-transparent px-6 py-3 text-sm font-medium uppercase tracking-wider text-neon-silver-base transition-all duration-300 hover:border-neon-silver-base hover:bg-neon-silver-base/10 sm:w-auto sm:px-8 sm:py-4"
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Indicateur de scroll moderne */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-8">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-neon-silver-base/50 sm:text-xs">
              Scroll
            </span>
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-neon-blue-base/20 blur-lg animate-pulse" />
              <svg
                className="relative h-5 w-5 animate-bounce text-neon-blue-base/60 sm:h-6 sm:w-6"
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
        </div>
      </section>
    </>
  );
}
