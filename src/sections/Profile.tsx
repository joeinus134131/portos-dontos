import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, MapPin, Briefcase } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const factChips = [
  { icon: Briefcase, label: '7+ years shipping' },
  { icon: MapPin, label: 'Remote-first' },
  { icon: Clock, label: 'UTC±2' },
];

export default function Profile() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const chips = chipsRef.current;

    if (!section || !photo || !label || !headline || !body || !chips) return;

    const ctx = gsap.context(() => {
      // Photo animation
      gsap.fromTo(photo,
        { x: '-12vw', opacity: 0, rotate: -1 },
        {
          x: 0, opacity: 1, rotate: 0,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 35%',
            scrub: 0.5,
          }
        }
      );

      // Content animations with stagger
      const contentElements = [label, headline, body];
      gsap.fromTo(contentElements,
        { x: '10vw', opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 40%',
            scrub: 0.5,
          }
        }
      );

      // Chips animation
      const chipElements = chips.querySelectorAll('.fact-chip');
      gsap.fromTo(chipElements,
        { y: 24, opacity: 0, scale: 0.98 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 0.5,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full min-h-screen bg-[#0B0C10] py-[8vh] px-[7vw] flex items-center"
    >
      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[4vw] items-center">
        {/* Photo Card */}
        <div
          ref={photoRef}
          className="relative w-full max-w-[520px] aspect-[3/4] rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.45)] mx-auto lg:mx-0"
        >
          <img
            src="/images/profile_photo.jpg"
            alt="Working at desk"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        {/* Content Block */}
        <div ref={contentRef} className="flex flex-col gap-6">
          {/* Label */}
          <span
            ref={labelRef}
            className="font-mono-label text-[#B9FF2C]"
          >
            About
          </span>

          {/* Headline */}
          <h2
            ref={headlineRef}
            className="text-[clamp(28px,3.6vw,44px)] font-semibold text-[#F4F6FA] leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Systems thinker.<br />
            Clean code advocate.
          </h2>

          {/* Body */}
          <p
            ref={bodyRef}
            className="text-[16px] lg:text-[18px] text-[#A6ACB8] leading-relaxed max-w-[480px]"
          >
            I design backends that stay simple under load—clear contracts, 
            observable pipelines, and data models that age well. Passionate 
            about building systems that scale gracefully and maintain their 
            integrity over time.
          </p>

          {/* Fact Chips */}
          <div ref={chipsRef} className="flex flex-wrap gap-3 mt-4">
            {factChips.map((chip, index) => (
              <div
                key={index}
                className="fact-chip flex items-center gap-2 px-4 py-2.5 bg-[#14161B] rounded-full border border-[rgba(244,246,250,0.08)]"
              >
                <chip.icon className="w-4 h-4 text-[#B9FF2C]" />
                <span className="text-sm text-[#F4F6FA] font-medium">{chip.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
