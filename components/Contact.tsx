'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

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

      // Animation du formulaire
      if (formRef.current) {
        gsap.from(formRef.current.children, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 75%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi du formulaire à implémenter
    console.log('Form submitted:', formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen w-full bg-dark-base py-24 sm:py-32"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/2 right-1/4 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-neon-blue-base opacity-[0.06] blur-[80px] sm:h-[500px] sm:w-[500px] sm:blur-[100px]" />
      <div className="absolute bottom-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-neon-violet-base opacity-[0.06] blur-[70px] sm:h-[400px] sm:w-[400px] sm:blur-[90px]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Titre section */}
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-neon-silver-base/60 sm:text-sm">
            Contact
          </p>
          <h2
            ref={titleRef}
            className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            <span className="inline-block">Travaillons</span>{' '}
            <span className="inline-block bg-gradient-to-r from-neon-blue-light to-neon-violet-light bg-clip-text text-transparent">
              ensemble
            </span>
          </h2>
        </div>

        {/* Contenu */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Texte d'introduction */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-neon-silver-base sm:text-xl">
              Vous avez un projet en tête ?{' '}
              <span className="text-neon-blue-light font-medium">
                Discutons-en
              </span>
              .
            </p>
            <p className="text-base leading-relaxed text-neon-silver-base/80 sm:text-lg">
              Que ce soit pour une refonte complète, une nouvelle application,
              ou simplement explorer les possibilités de l&apos;IA dans votre
              projet, je suis là pour transformer vos idées en réalité.
            </p>

            {/* Informations de contact */}
            <div className="space-y-4 pt-8">
              <a
                href="mailto:contact@example.com"
                className="group flex items-center gap-3 text-sm text-neon-silver-base transition-colors hover:text-neon-blue-light sm:text-base"
              >
                <svg
                  className="h-5 w-5 text-neon-blue-base transition-transform group-hover:translate-x-1"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contact@example.com
              </a>
              <div className="flex items-center gap-3 text-sm text-neon-silver-base sm:text-base">
                <svg
                  className="h-5 w-5 text-neon-blue-base"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Disponible pour projets internationaux
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Nom */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium uppercase tracking-wider text-neon-silver-base"
              >
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-neon-blue-base/20 bg-dark-elevated/40 px-4 py-3 text-foreground placeholder-neon-silver-base/40 backdrop-blur-xl transition-all duration-300 focus:border-neon-blue-base/50 focus:outline-none focus:ring-2 focus:ring-neon-blue-base/20"
                placeholder="Votre nom"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium uppercase tracking-wider text-neon-silver-base"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-neon-blue-base/20 bg-dark-elevated/40 px-4 py-3 text-foreground placeholder-neon-silver-base/40 backdrop-blur-xl transition-all duration-300 focus:border-neon-blue-base/50 focus:outline-none focus:ring-2 focus:ring-neon-blue-base/20"
                placeholder="votre@email.com"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium uppercase tracking-wider text-neon-silver-base"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full resize-none rounded-lg border border-neon-blue-base/20 bg-dark-elevated/40 px-4 py-3 text-foreground placeholder-neon-silver-base/40 backdrop-blur-xl transition-all duration-300 focus:border-neon-blue-base/50 focus:outline-none focus:ring-2 focus:ring-neon-blue-base/20"
                placeholder="Parlez-moi de votre projet..."
              />
            </div>

            {/* Bouton submit */}
            <button
              type="submit"
              className="group w-full rounded-full border border-neon-blue-base/30 bg-transparent px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-neon-blue-light transition-all duration-300 hover:border-neon-blue-base hover:bg-neon-blue-base/5 sm:px-10 sm:py-4 sm:text-base"
            >
              <span className="flex items-center justify-center gap-2">
                Envoyer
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
              </span>
            </button>
          </form>
        </div>
      </div>

      {/* Footer minimal */}
      <footer className="mt-20 border-t border-neon-blue-base/10 pt-12 text-center">
        <p className="text-sm text-neon-silver-base/60">
          © {new Date().getFullYear()} Portfolio. Tous droits réservés.
        </p>
      </footer>
    </section>
  );
}

