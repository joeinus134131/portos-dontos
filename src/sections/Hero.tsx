import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const decorRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const decorElements = decorRefs.current.filter(Boolean);

    if (!section || !portrait || !headline || !subheadline || !cta) return;

    const ctx = gsap.context(() => {
      // Load animation (auto-play on mount)
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Portrait entrance
      loadTl.fromTo(portrait,
        { opacity: 0, y: -40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9 }
      );

      // Headline entrance
      loadTl.fromTo(headline,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.6'
      );

      // Subheadline + CTA entrance
      loadTl.fromTo([subheadline, cta],
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
        '-=0.4'
      );

      // Decorative blocks entrance
      loadTl.fromTo(decorElements,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.5, stagger: 0.06 },
        '-=0.5'
      );

      // Scroll-driven EXIT animation (70%-100%)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([portrait, headline, subheadline, cta, ...decorElements], {
              opacity: 1, x: 0, y: 0, scale: 1
            });
          }
        }
      });

      // Portrait exit (70%-100%)
      scrollTl.fromTo(portrait,
        { y: 0, scale: 1, opacity: 1 },
        { y: '-22vh', scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Headline exit
      scrollTl.fromTo(headline,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Subheadline + CTA exit
      scrollTl.fromTo([subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.72
      );

      // Decorative blocks exit
      scrollTl.fromTo(decorElements.slice(0, 2),
        { scale: 1, opacity: 1 },
        { scale: 0.8, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(decorElements.slice(2),
        { x: 0, opacity: 1 },
        { x: (i) => (i % 2 === 0 ? '-6vw' : '6vw'), opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen bg-[#0B0C10] overflow-hidden z-10"
    >
      {/* Decorative Blocks */}
      {/* Lime square - top left */}
      <div
        ref={(el) => { decorRefs.current[0] = el; }}
        className="absolute left-[6vw] top-[10vh] w-[6vw] h-[6vw] max-w-[80px] max-h-[80px] bg-[#B9FF2C] rounded-lg"
      />
      {/* White square - top right */}
      <div
        ref={(el) => { decorRefs.current[1] = el; }}
        className="absolute right-[6vw] top-[10vh] w-[6vw] h-[6vw] max-w-[80px] max-h-[80px] bg-[#F4F6FA] rounded-lg"
      />
      {/* Lime bar - bottom left */}
      <div
        ref={(el) => { decorRefs.current[2] = el; }}
        className="absolute left-[6vw] top-[82vh] w-[18vw] h-[3.2vh] max-h-[36px] bg-[#B9FF2C] rounded-full"
      />
      {/* White bar - bottom right */}
      <div
        ref={(el) => { decorRefs.current[3] = el; }}
        className="absolute right-[6vw] top-[82vh] w-[18vw] h-[3.2vh] max-h-[36px] bg-[#F4F6FA] rounded-full"
      />

      {/* Portrait Card */}
      <div
        ref={portraitRef}
        className="absolute left-1/2 top-[10vh] -translate-x-1/2 w-[34vw] h-[34vw] max-w-[420px] max-h-[420px] rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
      >
        <img
          src="/images/hero_portrait.jpg"
          alt="Backend Developer"
          className="w-full h-full object-cover grayscale"
        />
      </div>

      {/* Headline */}
      <h1
        ref={headlineRef}
        className="absolute left-1/2 top-[54vh] -translate-x-1/2 text-[clamp(36px,5vw,64px)] font-bold text-[#F4F6FA] uppercase tracking-tight text-center whitespace-nowrap"
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        Backend Engineer
      </h1>

      {/* Subheadline */}
      <p
        ref={subheadlineRef}
        className="absolute left-1/2 top-[62vh] -translate-x-1/2 text-[clamp(14px,1.8vw,18px)] text-[#A6ACB8] font-medium tracking-wide text-center"
      >
        APIs • Infrastructure • Data
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToWork}
        className="absolute left-1/2 top-[72vh] -translate-x-1/2 btn-primary flex items-center gap-2 text-sm font-semibold"
      >
        View selected work
        <ChevronDown className="w-4 h-4" />
      </button>

      {/* Micro line */}
      <p className="absolute left-1/2 top-[80vh] -translate-x-1/2 text-xs text-[#A6ACB8] font-mono-label opacity-60">
        Open to remote roles
      </p>
    </section>
  );
}
