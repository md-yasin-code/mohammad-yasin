"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MotionExperience() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45
          }
        });
      }

      ScrollTrigger.batch(
        ".section-label, .about-grid, .terminal-shell, .timeline-item, .interest-card, .certificates-preview-card, .contact-detail-card",
        {
          start: "top 91%",
          once: true,
          onEnter: (elements) => gsap.fromTo(
            elements,
            { y: 24, opacity: 0, filter: "blur(4px)" },
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.78,
              stagger: 0.09,
              ease: "power3.out",
              overwrite: true,
              clearProps: "filter"
            }
          )
        }
      );

      gsap.utils.toArray<HTMLElement>(
        ".section-heading, .projects-heading, .contact-section h2"
      ).forEach((element) => {
        gsap.fromTo(
          element,
          { y: 22, opacity: 0, clipPath: "inset(0 0 18% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.85,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: element,
              start: "top 91%",
              once: true
            }
          }
        );
      });

      const projectCards = gsap.utils.toArray<HTMLElement>(".project-card");
      if (projectCards.length) {
        gsap.fromTo(
          projectCards,
          { y: 42, opacity: 0, scale: 0.975, rotateX: 3, transformPerspective: 1000 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.82,
            stagger: 0.13,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".project-grid",
              start: "top 86%",
              once: true
            }
          }
        );
      }

      const certificateCards = gsap.utils.toArray<HTMLElement>(".preview-certificate");
      if (certificateCards.length) {
        gsap.fromTo(
          certificateCards,
          { y: 26, opacity: 0, rotate: (index) => (index - 1) * 5, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            rotate: (index) => (index - 1) * 2,
            scale: 1,
            duration: 0.9,
            stagger: 0.14,
            ease: "back.out(1.45)",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".certificates-preview-art",
              start: "top 88%",
              once: true
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={progressRef} />
    </div>
  );
}
