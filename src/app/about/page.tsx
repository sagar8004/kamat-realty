"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Blueprint from "../../../components/Blueprint";

// Counter component for animation
function AnimatedCounter({ target, suffix = "" }: { target: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const duration = 1400;
        const startTime = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      }
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// Reveal utility
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(() => {
          el.classList.add("in-view");
        }, delay);
        observer.unobserve(el);
      }
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export default function About() {
  return (
    <>
      {/* ============ PAGE INTRO ============ */}
      <section className="page-banner">
        <img src="https://picsum.photos/seed/kamat-about-hero/1900/1200" alt="Kamat Realty architecture" />
        <Blueprint cols={8} rows={4} />
        <div className="page-banner-inner">
          <span className="eyebrow">About Kamat Realty</span>
          <h1 className="h-xl mt-24" style={{ maxWidth: '16ch' }}>Building Goa's spaces since 2016.</h1>
          <p className="body-lg mt-24" style={{ color: '#B7B6AF', maxWidth: '48ch' }}>Kamat Realty specialises in residential, commercial and hotel developments across Goa.</p>
        </div>
      </section>

      {/* ============ COMPANY STORY ============ */}
      <section className="section">
        <div className="wrap grid-12 story-cols">
          <Reveal className="story-label">
            <span className="eyebrow">Our Story</span>
          </Reveal>
          <div className="story-body">
            <Reveal className="reveal-mask"><p className="h-md" style={{ fontFamily: 'var(--serif)', fontWeight: 300 }}>Kamat Realty is a partnership firm registered in Panjim, Goa, with Mr. Ramesh A. Kamat and Mr. Rohan R. Kamat as Partners.</p></Reveal>
            <Reveal className="mt-32"><p className="body-lg">With operations having commenced in 2016, the firm has successfully delivered various projects across the state. Kamat Realty is the sister concern of Kamat Construction Pvt. Ltd., the parent company of the Kamat group of companies — pioneers in the Goan real estate sector and at the forefront of innovation for decades.</p></Reveal>
            <Reveal className="mt-24"><p className="body-lg">The group has been in the construction and hospitality industry for over 45 years, with more than 60 construction projects spanning residential and commercial developments. Considered a pioneer of the "Ownership Apartments" concept in Goa since the early 1970s, the Kamat group also holds a presence in the hospitality sector.</p></Reveal>
          </div>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section className="section-tight">
        <div className="wrap">
          <Reveal><span className="eyebrow">Our Journey</span></Reveal>
          <div className="timeline mt-48">
            {[
              { year: "1970s", title: "Ownership Apartments", desc: "Kamat group pioneers the \"Ownership Apartments\" concept in Goa." },
              { year: "45+ Yrs", title: "Construction & Hospitality Experience", desc: "Decades of continuous presence across Goa's built environment." },
              { year: "60+", title: "Projects Delivered", desc: "A mix of residential and commercial developments across the group." },
              { year: "2016", title: "Kamat Realty Commences", desc: "Operations begin, extending the group's legacy into new developments." }
            ].map((item, i) => (
              <Reveal key={i} className="tl-row">
                <span className="tl-year">{item.year}</span>
                <div><h4 className="tl-title">{item.title}</h4><p className="tl-desc">{item.desc}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VALUES / KEY FOCUS ============ */}
      <section className="section dark">
        <div className="wrap">
          <Reveal><span className="eyebrow">What Guides Us</span></Reveal>
          <Reveal><h2 className="h-lg mt-16">Built on Principles</h2></Reveal>
          <div className="focus-list mt-64 stagger">
            {[
              { num: "01", title: "After Sales Service", desc: "Long-term support that continues well beyond delivery." },
              { num: "02", title: "Quality & Durability", desc: "Built with lasting standards and considered material choices." },
              { num: "03", title: "Clear Title", desc: "Confidence through transparency at every stage." },
              { num: "04", title: "Timely Delivery", desc: "A firm commitment to promised timelines." },
              { num: "05", title: "Design & Layout", desc: "Thoughtful spaces designed around how people live." },
              { num: "06", title: "Façade & Elevation", desc: "Architecture with a distinct and lasting identity." }
            ].map((focus, i) => (
              <Reveal key={focus.num} className="focus-item" delay={i * 90}>
                <span className="focus-num">{focus.num}</span>
                <div className="focus-body"><h4>{focus.title}</h4><p>{focus.desc}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta-section">
        <div className="cta-bg" style={{ backgroundImage: "linear-gradient(180deg, rgba(11,13,16,.55), rgba(11,13,16,.86)), url('https://picsum.photos/seed/kamat-about-cta/1800/1000')" }}></div>
        <Blueprint cols={6} rows={3} showTicks={false} />
        <div className="cta-inner">
          <span className="eyebrow center" style={{ justifyContent: 'center' }}>Crafted for Goa</span>
          <h2 className="h-xl mt-24">Crafted for Goa.<br/>Built for the future.</h2>
          <div className="cta-btns">
            <Link href="/#projects" className="btn btn-fill">Explore Projects
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
