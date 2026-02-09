import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, FileText, Check, Copy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: FileText, label: 'Resume', href: '#' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const limePanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  const [copied, setCopied] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const limePanel = limePanelRef.current;
    const content = contentRef.current;
    const photo = photoRef.current;
    const links = linksRef.current;

    if (!section || !limePanel || !content || !photo || !links) return;

    const contentElements = content.querySelectorAll('.animate-in');

    const ctx = gsap.context(() => {
      // Lime panel animation
      gsap.fromTo(limePanel,
        { x: '-20vw', opacity: 0 },
        {
          x: 0, opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 0.5,
          }
        }
      );

      // Content animation
      gsap.fromTo(contentElements,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 35%',
            scrub: 0.5,
          }
        }
      );

      // Photo animation
      gsap.fromTo(photo,
        { x: '14vw', opacity: 0, scale: 0.98 },
        {
          x: 0, opacity: 1, scale: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 35%',
            scrub: 0.5,
          }
        }
      );

      // Links animation
      gsap.fromTo(links,
        { y: 16, opacity: 0 },
        {
          y: 0, opacity: 1,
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

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@backend.dev');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full min-h-screen bg-[#0B0C10] overflow-hidden"
    >
      {/* Left Lime Panel */}
      <div
        ref={limePanelRef}
        className="absolute left-0 top-0 w-full lg:w-[44vw] h-full bg-[#B9FF2C]"
      />

      <div className="relative w-full h-full min-h-screen py-[8vh] px-[7vw] flex items-center">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[4vw] items-center">
          {/* Left Content (on lime) */}
          <div ref={contentRef} className="relative z-10 lg:pl-0">
            <h2
              className="animate-in text-[clamp(28px,3.6vw,44px)] font-semibold text-[#0B0C10] leading-tight mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Let's build<br />something solid.
            </h2>
            <p className="animate-in text-[15px] lg:text-[16px] text-[#0B0C10]/80 leading-relaxed max-w-[320px] mb-8">
              Tell me what you're shipping. I'll reply within 48 hours.
            </p>
            <button
              onClick={copyEmail}
              className="animate-in flex items-center gap-2 px-6 py-3 bg-[#0B0C10] text-[#F4F6FA] rounded-full font-medium text-sm hover:bg-[#14161B] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#B9FF2C]" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy email
                </>
              )}
            </button>
          </div>

          {/* Right Photo + Links */}
          <div className="flex flex-col items-center lg:items-start gap-8">
            <div
              ref={photoRef}
              className="relative w-full max-w-[520px] aspect-[4/3] rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
            >
              <img
                src="/images/contact_photo.jpg"
                alt="Contact"
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Social Links */}
            <div ref={linksRef} className="flex gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#14161B] rounded-full border border-[rgba(244,246,250,0.08)] hover:border-[#B9FF2C]/30 transition-colors group"
                >
                  <link.icon className="w-4 h-4 text-[#A6ACB8] group-hover:text-[#B9FF2C] transition-colors" />
                  <span className="text-sm text-[#F4F6FA] font-medium">{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
