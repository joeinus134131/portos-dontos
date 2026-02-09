import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, PenTool, Rocket, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Map domain constraints and failure modes first.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Design',
    description: 'Contracts, schemas, and testable boundaries.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'Ship',
    description: 'Incremental releases with metrics and rollbacks.',
    icon: Rocket,
  },
  {
    number: '04',
    title: 'Improve',
    description: 'Refactor under tests; optimize what matters.',
    icon: TrendingUp,
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const squaresRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const stepsContainer = stepsRef.current;
    const photo = photoRef.current;
    const squares = squaresRef.current;

    if (!section || !header || !stepsContainer || !photo || !squares) return;

    const stepElements = stepsContainer.querySelectorAll('.process-step');
    const squareElements = squares.querySelectorAll('.accent-square');

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(header,
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
          }
        }
      );

      // Steps animation
      gsap.fromTo(stepElements,
        { x: '-6vw', opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 0.5,
          }
        }
      );

      // Photo animation
      gsap.fromTo(photo,
        { x: '12vw', opacity: 0, rotate: 1 },
        {
          x: 0, opacity: 1, rotate: 0,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 35%',
            scrub: 0.5,
          }
        }
      );

      // Squares animation
      gsap.fromTo(squareElements,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1, opacity: 1, stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: 'top 50%',
            end: 'top 20%',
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
      id="process"
      className="relative w-full min-h-screen bg-[#14161B] py-[8vh] px-[7vw]"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[4vw]">
        {/* Left Content */}
        <div>
          {/* Header */}
          <div ref={headerRef} className="mb-10">
            <span className="font-mono-label text-[#B9FF2C] block mb-3">
              Process
            </span>
            <h2
              className="text-[clamp(28px,3.6vw,44px)] font-semibold text-[#F4F6FA]"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              How I build
            </h2>
          </div>

          {/* Steps */}
          <div ref={stepsRef} className="flex flex-col gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="process-step flex items-start gap-4 p-4 rounded-2xl hover:bg-[#0B0C10]/50 transition-colors group"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#0B0C10] flex items-center justify-center border border-[rgba(244,246,250,0.06)] group-hover:border-[#B9FF2C]/30 transition-colors">
                  <step.icon className="w-5 h-5 text-[#B9FF2C]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-[#A6ACB8] font-mono-label">
                      {step.number}
                    </span>
                    <h3
                      className="text-lg font-semibold text-[#F4F6FA]"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-[14px] text-[#A6ACB8] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Photo */}
        <div className="relative flex flex-col items-center lg:items-end">
          <div
            ref={photoRef}
            className="relative w-full max-w-[420px] aspect-[3/4] rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
          >
            <img
              src="/images/process_photo.jpg"
              alt="Whiteboard planning"
              className="w-full h-full object-cover grayscale"
            />
          </div>

          {/* Accent Squares */}
          <div ref={squaresRef} className="flex gap-3 mt-6 lg:mr-10">
            <div className="accent-square w-[48px] h-[48px] bg-[#F4F6FA] rounded-lg" />
            <div className="accent-square w-[48px] h-[48px] bg-[#B9FF2C] rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
