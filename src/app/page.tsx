"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import ScrollHero from "../../components/ScrollHero";
import Blueprint from "../../components/Blueprint";
import { projects } from "../../data/projects";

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
function Reveal({ children, className = "", delay = 0, style }: { children: React.ReactNode, className?: string, delay?: number, style?: React.CSSProperties }) {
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

  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects = projects.filter(p => activeTab === "all" || p.status === activeTab);

  // Horizontal gallery drag
  const galleryRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;

    const down = (e: PointerEvent) => {
      isDown = true;
      gallery.classList.add('dragging');
      startX = e.pageX - gallery.offsetLeft;
      scrollLeft = gallery.scrollLeft;
    };
    const up = () => { isDown = false; gallery.classList.remove('dragging'); };
    const move = (e: PointerEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - gallery.offsetLeft;
      gallery.scrollLeft = scrollLeft - (x - startX) * 1.4;
    };

    const wheel = (e: WheelEvent) => {
      if (e.deltaY !== 0 && Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
        e.preventDefault();
        gallery.scrollLeft += e.deltaY;
      }
    };

    gallery.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    gallery.addEventListener('pointerleave', up);
    gallery.addEventListener('pointermove', move);
    gallery.addEventListener('wheel', wheel, { passive: false });

    return () => {
      gallery.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      gallery.removeEventListener('pointerleave', up);
      gallery.removeEventListener('pointermove', move);
      gallery.removeEventListener('wheel', wheel);
    };
  }, []);

  return (
    <>
      <ScrollHero />

      {/* ============ INTRO ============ */}
      <section className="section">
        <div className="wrap grid-12 intro-grid">
          <Reveal className="intro-label-col">
            <span className="eyebrow">Kamat Realty</span>
          </Reveal>
          <div className="intro-stmt-col">
            <Reveal className="reveal-mask"><h2 className="h-lg">Precision in every plan. Permanence in every place.</h2></Reveal>
          </div>
          <Reveal className="intro-desc-col">
            <p className="body-lg">With operations commenced in 2016, Kamat Realty has undertaken residential, commercial and hospitality developments across Goa — shaped by a deep understanding of the state's architecture, climate and way of life.</p>
            <Link href="/about" className="text-link mt-24">Discover Kamat Realty <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></Link>
          </Reveal>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="section-tight dark">
        <div className="wrap">
          <Reveal><span className="eyebrow">By The Numbers</span></Reveal>
          <div className="stats-row mt-32 stagger">
            <Reveal className="stat-item">
              <div className="num-xl"><AnimatedCounter target={2016} /></div>
              <p>Operations Commenced</p>
            </Reveal>
            <Reveal className="stat-item" delay={90}>
              <div className="num-xl"><AnimatedCounter target={45} suffix="+" /></div>
              <p>Years of Group Experience</p>
            </Reveal>
            <Reveal className="stat-item" delay={180}>
              <div className="num-xl"><AnimatedCounter target={60} suffix="+" /></div>
              <p>Construction Projects</p>
            </Reveal>
            <Reveal className="stat-item" delay={270}>
              <div className="num-xl"><AnimatedCounter target={3} /></div>
              <p>Core Property Segments</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ PROJECTS SHOWCASE ============ */}
      <section className="section" id="projects">
        <div className="wrap">
          <Reveal className="flex-between">
            <div>
              <span className="eyebrow">Our Projects</span>
              <h2 className="h-lg mt-16">Spaces designed for living,<br/>working and experiencing Goa.</h2>
            </div>
            <div className="projects-tabs">
              <button className={activeTab === "all" ? "active" : ""} onClick={() => setActiveTab("all")}>All</button>
              <button className={activeTab === "ongoing" ? "active" : ""} onClick={() => setActiveTab("ongoing")}>Ongoing</button>
              <button className={activeTab === "completed" ? "active" : ""} onClick={() => setActiveTab("completed")}>Completed</button>
            </div>
          </Reveal>

          <div className="mt-64">
            {filteredProjects.map((p, index) => (
              <Link href={`/projects/${p.id}`} key={p.id} className={`project-row ${index % 2 !== 0 ? 'reverse' : ''}`}>
                <Reveal className="p-media reveal-img">
                  <img src={p.thumbnail} alt={`${p.name} exterior`} />
                  <div className="p-overlay"><span className="view-tag">View Project</span></div>
                </Reveal>
                <div className="p-info">
                  <span className={`p-status ${p.status}`}>{p.statusText}</span>
                  <h3 className="p-name">{p.name} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></h3>
                  <span className="p-loc">{p.location}</span>
                  <p className="p-desc">{p.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HORIZONTAL GALLERY ============ */}
      <section className="section-tight">
        <Reveal className="wrap flex-between">
          <span className="eyebrow">Across Our Developments</span>
          <span className="body-lg" style={{ maxWidth: '32ch' }}>Drag to explore — architecture, interiors and landscape across the portfolio.</span>
        </Reveal>
        <div className="mt-48 hgallery-wrap">
          <div className="hgallery" ref={galleryRef}>
            <div className="hg-item reveal-img"><img src="https://picsum.photos/seed/kamat-hg1/900/1100" alt=""/><span className="hg-cap">01 / Exterior</span></div>
            <div className="hg-item reveal-img"><img src="https://picsum.photos/seed/kamat-hg2/900/700" alt=""/><span className="hg-cap">02 / Living</span></div>
            <div className="hg-item reveal-img"><img src="https://picsum.photos/seed/kamat-hg3/900/1100" alt=""/><span className="hg-cap">03 / Landscape</span></div>
            <div className="hg-item reveal-img"><img src="https://picsum.photos/seed/kamat-hg4/900/700" alt=""/><span className="hg-cap">04 / Amenities</span></div>
            <div className="hg-item reveal-img"><img src="https://picsum.photos/seed/kamat-hg5/900/1100" alt=""/><span className="hg-cap">05 / Detail</span></div>
          </div>
        </div>
      </section>

      {/* ============ KEY FOCUS ============ */}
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
                <svg className="focus-arrow" viewBox="0 0 24 24" fill="none" stroke="#7FB4E3" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ARCHITECTURAL IMAGE REVEAL ============ */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <Reveal className="reveal-img reveal-clip" style={{ height: '78vh', position: 'relative' }}>
          <img src="https://picsum.photos/seed/kamat-arch/1900/1200" alt="Architectural detail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <Blueprint cols={10} rows={5} showTicks={false} />
        </Reveal>
      </section>

      {/* ============ ABOUT PREVIEW ============ */}
      <section className="section">
        <div className="wrap split-media">
          <Reveal className="reveal-img"><img src="https://picsum.photos/seed/kamat-legacy/1000/1200" alt="Kamat Realty legacy" /></Reveal>
          <div>
            <Reveal><span className="eyebrow">A Legacy Built in Goa</span></Reveal>
            <Reveal className="reveal-mask mt-16"><h2 className="h-lg">Four decades of building trust across the coast.</h2></Reveal>
            <Reveal className="mt-24"><p className="body-lg">The Kamat group has been involved in construction and hospitality for over 45 years, completing more than 60 projects across residential and commercial sectors — and is considered a pioneer of the "Ownership Apartments" concept in Goa since the early 1970s.</p></Reveal>
            <Reveal className="legacy-nums mt-32">
              <div><div className="num-xl" style={{ color: 'var(--blue)' }}><AnimatedCounter target={45} suffix="+" /></div><p>Years in construction & hospitality</p></div>
              <div><div className="num-xl" style={{ color: 'var(--blue)' }}><AnimatedCounter target={60} suffix="+" /></div><p>Completed projects</p></div>
            </Reveal>
            <Reveal className="mt-32">
              <Link href="/about" className="btn btn-fill">Discover Kamat Realty
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta-section" id="contact">
        <div className="cta-bg"></div>
        <Blueprint cols={6} rows={3} showTicks={false} />
        <div className="cta-inner">
          <span className="eyebrow center" style={{ justifyContent: 'center' }}>Get In Touch</span>
          <h2 className="h-xl mt-24">Let's build something that lasts.</h2>
          <p className="body-lg mt-16" style={{ color: '#B7B6AF', maxWidth: '48ch', margin: '16px auto 0' }}>Explore our developments or speak with our team about your next property.</p>
          <div className="cta-btns">
            <Link href="#projects" className="btn btn-fill">View Projects
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </Link>
            <Link href="tel:+918767030983" className="btn btn-line" style={{ borderColor: 'rgba(255,255,255,.5)', color: '#fff' }}>Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
