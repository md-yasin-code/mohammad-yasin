"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function MotionExperience() {
 const progressRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  gsap.registerPlugin(ScrollTrigger);
  const ctx=gsap.context(()=>{
   if(progressRef.current)gsap.to(progressRef.current,{scaleX:1,ease:"none",scrollTrigger:{trigger:document.documentElement,start:"top top",end:"bottom bottom",scrub:.35}});
   ScrollTrigger.batch(".section-label, .about-grid, .terminal-shell, .project-card, .timeline-item, .interest-card",{start:"top 92%",once:true,onEnter:(elements)=>gsap.fromTo(elements,{y:18,opacity:0},{y:0,opacity:1,duration:.55,stagger:.06,ease:"power2.out",overwrite:true})});
   gsap.utils.toArray<HTMLElement>(".section-heading, .projects-heading, .contact-section h2").forEach(element=>gsap.fromTo(element,{y:16,opacity:0},{y:0,opacity:1,duration:.6,ease:"power2.out",scrollTrigger:{trigger:element,start:"top 92%",once:true}}));
  });
  return()=>ctx.revert();
 },[]);
 return <div className="scroll-progress" aria-hidden="true"><div ref={progressRef}/></div>;
}
