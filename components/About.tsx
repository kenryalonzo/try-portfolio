'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Animation du titre - révélation progressive
      if (titleRef.current) {
        const words = Array.from(titleRef.current.children);
        gsap.from(words, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // Animation du contenu
      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // Animation de l'image avec parallax
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: -50,
          scale: 1.05,
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="présentation"
      className="relative min-h-screen w-full bg-dark-base py-24 sm:py-32"
    >
      {/* Gradient orbs subtils */}
      <div className="absolute top-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-neon-violet-base opacity-[0.06] blur-[80px] sm:h-[500px] sm:w-[500px] sm:blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Titre section */}
        <div className="mb-16 text-center sm:mb-20">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-neon-silver-base/60 sm:text-sm">
            À propos
          </p>
          <h2
            ref={titleRef}
            className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="inline-block">Vision</span>{' '}
            <span className="inline-block bg-gradient-to-r from-neon-blue-light to-neon-violet-light bg-clip-text text-transparent">
              &amp;
            </span>{' '}
            <span className="inline-block">Création</span>
          </h2>
        </div>

        {/* Contenu principal */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Texte */}
          <div
            ref={contentRef}
            className="flex flex-col justify-center space-y-6 sm:space-y-8"
          >
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-neon-silver-base sm:text-lg">
                Je transforme les concepts en{' '}
                <span className="text-neon-blue-light font-medium">
                  expériences digitales mémorables
                </span>
                . Chaque projet est une opportunité de repousser les limites du
                possible.
              </p>
              <p className="text-base leading-relaxed text-neon-silver-base/80 sm:text-lg">
                L&apos;intelligence artificielle n&apos;est pas une menace pour
                la créativité, mais un{' '}
                <span className="text-neon-violet-light font-medium">
                  multiplicateur de potentiel
                </span>
                . Elle accélère l&apos;exécution sans jamais remplacer
                l&apos;intention.
              </p>
            </div>

            {/* Liste de compétences */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-sm text-neon-silver-base sm:text-base">
                <div className="h-1 w-1 rounded-full bg-neon-blue-base" />
                <span>
                  Développement web moderne{' '}
                  <span className="text-neon-silver-base/60">
                    (React, Next.js, TypeScript)
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-neon-silver-base sm:text-base">
                <div className="h-1 w-1 rounded-full bg-neon-blue-base" />
                <span>
                  Design d&apos;interfaces{' '}
                  <span className="text-neon-silver-base/60">
                    (UI/UX, Design Systems)
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-neon-silver-base sm:text-base">
                <div className="h-1 w-1 rounded-full bg-neon-blue-base" />
                <span>
                  Intégration IA{' '}
                  <span className="text-neon-silver-base/60">
                    (Stratégie &amp; Implémentation)
                  </span>
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a
                href="#projets"
                className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.15em] text-neon-blue-light transition-colors hover:text-neon-blue-base sm:text-base"
              >
                Découvrir mes projets
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Image / Visual */}
          <div ref={imageRef} className="relative flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Carte avec effet glassmorphism */}
              <div className="relative overflow-hidden rounded-2xl border border-neon-blue-base/10 bg-dark-elevated/40 p-8 backdrop-blur-xl sm:p-12">
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue-base/5 via-transparent to-neon-violet-base/5" />

                {/* Contenu de la carte */}
                <div className="relative z-10 space-y-6">
                  {/* Statistiques ou métriques */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-neon-blue-light sm:text-4xl">
                        50+
                      </div>
                      <div className="text-xs uppercase tracking-wider text-neon-silver-base/60 sm:text-sm">
                        Projets
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-neon-violet-light sm:text-4xl">
                        5+
                      </div>
                      <div className="text-xs uppercase tracking-wider text-neon-silver-base/60 sm:text-sm">
                        Années
                      </div>
                    </div>
                  </div>

                  {/* Séparateur */}
                  <div className="h-px bg-gradient-to-r from-transparent via-neon-blue-base/20 to-transparent" />

                  {/* Citation */}
                  <blockquote className="text-sm italic leading-relaxed text-neon-silver-base sm:text-base">
                    &ldquo;La technologie la plus avancée est celle qui se fait
                    oublier au profit de l&apos;expérience.&rdquo;
                  </blockquote>
                </div>

                {/* Glow effect */}
                <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-r from-neon-blue-base/20 via-neon-violet-base/20 to-neon-blue-base/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-50" />
              </div>

              {/* Éléments décoratifs */}
              <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full border border-neon-blue-base/20 bg-neon-blue-base/5 blur-xl" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full border border-neon-violet-base/20 bg-neon-violet-base/5 blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

