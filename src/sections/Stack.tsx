import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techList = {
  colA: ['TypeScript / Node', 'Python', 'Go'],
  colB: ['PostgreSQL', 'Redis', 'Kafka'],
  infra: ['AWS • GCP • Docker • K8s'],
};

export default function Stack() {
  const sectionRef = useRef<HTMLElement>(null);
  const limePanelRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const squaresRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const limePanel = limePanelRef.current;
    const photo = photoRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const list = listRef.current;
    const squares = squaresRef.current;

    if (!section || !limePanel || !photo || !headline || !body || !list || !squares) return;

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

      // Lime Panel entrance (0%-30%)
      scrollTl.fromTo(limePanel,
        { x: '-40vw' },
        { x: 0, ease: 'none' },
        0
      );

      // Photo card entrance (0%-30%)
      scrollTl.fromTo(photo,
        { x: '60vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Headline + Body + List entrance (5%-30%)
      const textElements = [headline, body, ...list.querySelectorAll('.tech-item')];
      scrollTl.fromTo(textElements,
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.05
      );

      // Accent squares entrance (10%-30%)
      scrollTl.fromTo(squares.querySelectorAll('.accent-square'),
        { y: '10vh', opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.03, ease: 'none' },
        0.1
      );

      // SETTLE (30%-70%) - elements hold position

      // EXIT (70%-100%)
      scrollTl.fromTo(limePanel,
        { x: 0, opacity: 1 },
        { x: '-20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(photo,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo([headline, body, list],
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(squares.querySelectorAll('.accent-square'),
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
      id="stack"
      className="relative w-full h-screen bg-[#14161B] overflow-hidden z-20"
    >
      {/* Left Lime Panel */}
      <div
        ref={limePanelRef}
        className="absolute left-0 top-0 w-[34vw] h-full bg-[#B9FF2C]"
      />

      {/* Right Photo Card */}
      <div
        ref={photoRef}
        className="absolute left-[18vw] top-[14vh] w-[44vw] h-[30vw] max-w-[720px] max-h-[480px] rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
      >
        <img
          src="/images/stack_photo.jpg"
          alt="Typing on keyboard"
          className="w-full h-full object-cover grayscale"
        />
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[66vw] top-[16vh] text-[clamp(40px,4.5vw,64px)] font-bold text-[#F4F6FA]"
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        Stack
      </h2>

      {/* Body */}
      <p
        ref={bodyRef}
        className="absolute left-[66vw] top-[30vh] w-[28vw] max-w-[380px] text-[15px] lg:text-[16px] text-[#A6ACB8] leading-relaxed"
      >
        A pragmatic toolkit: strongly-typed languages, relational data, 
        and infrastructure as code.
      </p>

      {/* Tech List */}
      <div
        ref={listRef}
        className="absolute left-[66vw] top-[44vh] w-[28vw] max-w-[380px]"
      >
        <div className="grid grid-cols-2 gap-x-8 gap-y-2">
          {/* Column A */}
          <div className="flex flex-col gap-2">
            {techList.colA.map((tech, i) => (
              <span key={i} className="tech-item text-[14px] text-[#F4F6FA] font-medium">
                {tech}
              </span>
            ))}
          </div>
          {/* Column B */}
          <div className="flex flex-col gap-2">
            {techList.colB.map((tech, i) => (
              <span key={i} className="tech-item text-[14px] text-[#F4F6FA] font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>
        {/* Infrastructure row */}
        <div className="mt-4 pt-4 border-t border-[rgba(244,246,250,0.1)]">
          <span className="tech-item text-[14px] text-[#B9FF2C] font-medium">
            {techList.infra[0]}
          </span>
        </div>
      </div>

      {/* Accent Squares */}
      <div ref={squaresRef} className="absolute left-[66vw] top-[82vh] flex gap-3">
        <div className="accent-square w-[3.6vw] h-[3.6vw] max-w-[48px] max-h-[48px] bg-[#F4F6FA] rounded-lg" />
        <div className="accent-square w-[3.6vw] h-[3.6vw] max-w-[48px] max-h-[48px] bg-[#B9FF2C] rounded-lg" />
      </div>
    </section>
  );
}
