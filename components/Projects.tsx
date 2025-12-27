'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Données des projets - à remplacer par vos vrais projets
const projects = [
  {
    id: 1,
    title: 'Projet Premium',
    category: 'Web Design',
    description: 'Interface moderne avec intégration IA avancée',
    tech: ['React', 'Next.js', 'TypeScript'],
    image: '/assets/images/project-1.jpg',
  },
  {
    id: 2,
    title: 'Application Mobile',
    category: 'Mobile App',
    description: 'Expérience utilisateur optimisée et fluide',
    tech: ['React Native', 'Node.js'],
    image: '/assets/images/project-2.jpg',
  },
  {
    id: 3,
    title: 'Plateforme SaaS',
    category: 'Web App',
    description: 'Solution complète avec dashboard analytique',
    tech: ['Vue.js', 'PostgreSQL', 'AWS'],
    image: '/assets/images/project-3.jpg',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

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

      // Animation des projets avec stagger
      if (projectsRef.current) {
        const projectCards = Array.from(projectsRef.current.children);
        gsap.from(projectCards, {
          opacity: 0,
          y: 80,
          scale: 0.95,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: projectsRef.current,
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
      id="projets"
      className="relative min-h-screen w-full bg-dark-base py-24 sm:py-32"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/2 left-1/4 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue-base opacity-[0.06] blur-[80px] sm:h-[500px] sm:w-[500px] sm:blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Titre section */}
        <div className="mb-16 text-center sm:mb-20">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-neon-silver-base/60 sm:text-sm">
            Portfolio
          </p>
          <h2
            ref={titleRef}
            className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="inline-block">Réalisations</span>{' '}
            <span className="inline-block bg-gradient-to-r from-neon-blue-light to-neon-violet-light bg-clip-text text-transparent">
              &amp;
            </span>{' '}
            <span className="inline-block">Projets</span>
          </h2>
        </div>

        {/* Grille de projets */}
        <div
          ref={projectsRef}
          className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              className="group relative overflow-hidden rounded-xl border border-neon-blue-base/10 bg-dark-elevated/40 p-6 backdrop-blur-xl transition-all duration-500 hover:border-neon-blue-base/30 hover:bg-dark-elevated/60 sm:p-8"
            >
              {/* Gradient background au hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue-base/0 via-neon-violet-base/0 to-neon-blue-base/0 opacity-0 transition-opacity duration-500 group-hover:from-neon-blue-base/10 group-hover:via-neon-violet-base/5 group-hover:to-neon-blue-base/10 group-hover:opacity-100" />

              {/* Image placeholder */}
              <div className="relative mb-6 aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-neon-blue-base/10 via-neon-violet-base/10 to-neon-blue-base/10">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl font-bold text-neon-silver-base/30">
                    {project.title.charAt(0)}
                  </span>
                </div>
                {/* Overlay au hover */}
                <div className="absolute inset-0 bg-neon-blue-base/0 transition-colors duration-500 group-hover:bg-neon-blue-base/10" />
              </div>

              {/* Contenu */}
              <div className="relative z-10">
                <div className="mb-2 text-xs uppercase tracking-wider text-neon-blue-base sm:text-sm">
                  {project.category}
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground transition-colors group-hover:text-neon-blue-light sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-neon-silver-base/80 sm:text-base">
                  {project.description}
                </p>

                {/* Tags tech */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="rounded-full border border-neon-blue-base/20 bg-neon-blue-base/5 px-3 py-1 text-xs text-neon-silver-base sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Flèche au hover */}
              <div className="absolute bottom-6 right-6 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 sm:bottom-8 sm:right-8">
                <svg
                  className="h-5 w-5 text-neon-blue-light sm:h-6 sm:w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center sm:mt-20">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-neon-blue-base/30 bg-transparent px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-neon-blue-light transition-all duration-300 hover:border-neon-blue-base hover:bg-neon-blue-base/5 sm:px-10 sm:py-4 sm:text-base"
          >
            Voir tous les projets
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
    </section>
  );
}

