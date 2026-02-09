import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Billing Engine',
    description: 'Event-driven invoicing with idempotency guarantees. Handles millions of transactions daily with 99.99% reliability.',
    image: '/images/project_billing.jpg',
    tags: ['Node.js', 'Kafka', 'PostgreSQL'],
  },
  {
    title: 'Search Platform',
    description: 'Distributed indexing with typed queries and ranking. Sub-50ms query latency across 10M+ documents.',
    image: '/images/project_search.jpg',
    tags: ['Go', 'Elasticsearch', 'Redis'],
  },
  {
    title: 'Auth Service',
    description: 'OAuth2 + OIDC with rotating keys and audit logging. Serves 500K+ daily active users securely.',
    image: '/images/project_auth.jpg',
    tags: ['TypeScript', 'JWT', 'Vault'],
  },
];

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !header) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(header,
        { y: 24, opacity: 0 },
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

      // Card animations
      cards.forEach((card) => {
        const image = card?.querySelector('.card-image');
        const textElements = card?.querySelectorAll('.card-text');

        gsap.fromTo(card,
          { y: '10vh', opacity: 0, rotate: -0.5 },
          {
            y: 0, opacity: 1, rotate: 0,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 50%',
              scrub: 0.5,
            }
          }
        );

        if (image) {
          gsap.fromTo(image,
            { scale: 1.06 },
            {
              scale: 1,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 50%',
                scrub: 0.5,
              }
            }
          );
        }

        if (textElements) {
          gsap.fromTo(textElements,
            { x: '4vw', opacity: 0 },
            {
              x: 0, opacity: 1, stagger: 0.08,
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 45%',
                scrub: 0.5,
              }
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full bg-[#0B0C10] py-[8vh] px-[7vw]"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12">
          <span className="font-mono-label text-[#B9FF2C] block mb-3">
            Selected Work
          </span>
          <h2
            className="text-[clamp(28px,3.6vw,44px)] font-semibold text-[#F4F6FA]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Three systems I've built
          </h2>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="card-dark w-full overflow-hidden group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Image */}
                <div className="relative h-[280px] lg:h-[320px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="card-image w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#14161B]/50 lg:block hidden" />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <h3
                    className="card-text text-[clamp(22px,2.5vw,30px)] font-semibold text-[#F4F6FA] mb-3 flex items-center gap-2 group-hover:text-[#B9FF2C] transition-colors"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="card-text text-[15px] text-[#A6ACB8] leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="card-text flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-[#0B0C10] rounded-full text-xs text-[#A6ACB8] font-medium border border-[rgba(244,246,250,0.06)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
