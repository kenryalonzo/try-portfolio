'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    title: 'Précision',
    description:
      'Chaque détail compte. La qualité réside dans la maîtrise des nuances.',
  },
  {
    title: 'Innovation',
    description:
      "L'IA comme outil, la créativité comme guide. L'équilibre parfait.",
  },
  {
    title: 'Excellence',
    description:
      'Ne jamais se contenter. Toujours viser plus haut, plus loin, plus précis.',
  },
];

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const principlesRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Animation du titre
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

      // Animation du texte principal
      if (textRef.current) {
        gsap.from(textRef.current, {
          opacity: 0,
          y: 50,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 75%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // Animation des principes
      if (principlesRef.current) {
        gsap.from(principlesRef.current.children, {
          opacity: 0,
          x: -40,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: principlesRef.current,
            start: 'top 75%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="philosophie"
      className="relative min-h-screen w-full bg-dark-base py-24 sm:py-32"
    >
      {/* Gradient orbs subtils */}
      <div className="absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-violet-base opacity-[0.05] blur-[100px] sm:h-[600px] sm:w-[600px] sm:blur-[120px]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Titre section */}
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-neon-silver-base/60 sm:text-sm">
            Philosophie
          </p>
          <h2
            ref={titleRef}
            className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            <span className="inline-block">Manifeste</span>{' '}
            <span className="inline-block bg-gradient-to-r from-neon-blue-light to-neon-violet-light bg-clip-text text-transparent">
              créatif
            </span>
          </h2>
        </div>

        {/* Texte principal */}
        <div
          ref={textRef}
          className="mb-16 space-y-6 text-center sm:mb-20 sm:space-y-8"
        >
          <p className="text-lg leading-relaxed text-neon-silver-base sm:text-xl md:text-2xl">
            L&apos;intelligence artificielle transforme notre façon de créer,
            mais elle ne remplace pas{' '}
            <span className="text-neon-blue-light font-medium">
              la vision humaine
            </span>
            .
          </p>
          <p className="text-base leading-relaxed text-neon-silver-base/80 sm:text-lg">
            Chaque projet naît d&apos;une intention. L&apos;IA accélère
            l&apos;exécution,{' '}
            <span className="text-neon-violet-light font-medium">
              amplifie les possibles
            </span>
            , mais c&apos;est l&apos;humain qui donne le sens, la direction, la
            magie.
          </p>
        </div>

        {/* Principes */}
        <div
          ref={principlesRef}
          className="space-y-8 sm:space-y-10"
        >
          {principles.map((principle, index) => (
            <div
              key={index}
              className="group relative rounded-xl border border-neon-blue-base/10 bg-dark-elevated/20 p-8 backdrop-blur-xl transition-all duration-500 hover:border-neon-blue-base/20 hover:bg-dark-elevated/40 sm:p-10"
            >
              {/* Gradient au hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-blue-base/0 via-neon-violet-base/0 to-neon-blue-base/0 opacity-0 transition-opacity duration-500 group-hover:from-neon-blue-base/5 group-hover:via-neon-violet-base/5 group-hover:to-neon-blue-base/5 group-hover:opacity-100" />

              <div className="relative z-10">
                {/* Numéro */}
                <div className="mb-4 text-4xl font-bold text-neon-blue-base/30 sm:text-5xl">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Titre */}
                <h3 className="mb-3 text-2xl font-bold text-foreground transition-colors group-hover:text-neon-blue-light sm:text-3xl">
                  {principle.title}
                </h3>

                {/* Description */}
                <p className="text-base leading-relaxed text-neon-silver-base/80 sm:text-lg">
                  {principle.description}
                </p>
              </div>

              {/* Ligne décorative */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-neon-blue-base to-neon-violet-base transition-all duration-700 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Citation finale */}
        <div className="mt-16 text-center sm:mt-20">
          <blockquote className="text-xl italic leading-relaxed text-neon-silver-base sm:text-2xl">
            &ldquo;L&apos;excellence n&apos;est pas une destination,{' '}
            <span className="text-neon-blue-light font-medium">
              c&apos;est une direction
            </span>
            .&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}

