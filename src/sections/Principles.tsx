import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Principles() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const limePanelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const limePanel = limePanelRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const cta = ctaRef.current;
    const bars = barsRef.current;

    if (!section || !photo || !limePanel || !headline || !body || !cta || !bars) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      // Photo entrance (0%-30%)
      scrollTl.fromTo(photo,
        { x: '-60vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Lime panel entrance (0%-30%)
      scrollTl.fromTo(limePanel,
        { x: '50vw' },
        { x: 0, ease: 'none' },
        0
      );

      // Text elements entrance (5%-30%)
      scrollTl.fromTo([headline, body, cta],
        { x: '10vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.07, ease: 'none' },
        0.05
      );

      // Bottom bars entrance (10%-30%)
      scrollTl.fromTo(bars.querySelectorAll('.accent-bar'),
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
        0.1
      );

      // SETTLE (30%-70%) - elements hold position

      // EXIT (70%-100%)
      scrollTl.fromTo(photo,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(limePanel,
        { x: 0, opacity: 1 },
        { x: '20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo([headline, body, cta],
        { y: 0, opacity: 1 },
        { y: '-4vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bars.querySelectorAll('.accent-bar'),
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="principles"
      className="relative w-full h-screen bg-[#0B0C10] overflow-hidden z-30"
    >
      {/* Left Photo Card */}
      <div
        ref={photoRef}
        className="absolute left-[7vw] top-[16vh] w-[44vw] h-[30vw] max-w-[720px] max-h-[480px] rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
      >
        <img
          src="/images/principles_photo.jpg"
          alt="Reviewing notes"
          className="w-full h-full object-cover grayscale"
        />
      </div>

      {/* Right Lime Panel */}
      <div
        ref={limePanelRef}
        className="absolute left-[56vw] top-0 w-[44vw] h-full bg-[#B9FF2C]"
      />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[62vw] top-[18vh] text-[clamp(40px,4.5vw,64px)] font-bold text-[#0B0C10]"
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        Principles
      </h2>

      {/* Body */}
      <p
        ref={bodyRef}
        className="absolute left-[62vw] top-[36vh] w-[34vw] max-w-[420px] text-[15px] lg:text-[16px] text-[#0B0C10]/80 leading-relaxed"
      >
        Observability first. Small interfaces. Fast feedback loops. 
        I optimize for maintainability—then performance. Clean code 
        isn't just about aesthetics; it's about long-term velocity.
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        className="absolute left-[62vw] top-[58vh] flex items-center gap-2 px-6 py-3 bg-[#0B0C10] text-[#F4F6FA] rounded-full font-medium text-sm hover:bg-[#14161B] transition-colors"
      >
        Read the blog
        <ExternalLink className="w-4 h-4" />
      </button>

      {/* Bottom Accent Bars */}
      <div ref={barsRef} className="absolute left-[7vw] top-[76vh] flex gap-3">
        <div className="accent-bar w-[18vw] h-[3.2vh] max-h-[36px] bg-[#B9FF2C] rounded-full" />
        <div className="accent-bar w-[18vw] h-[3.2vh] max-h-[36px] bg-[#F4F6FA] rounded-full" />
      </div>
    </section>
  );
}
