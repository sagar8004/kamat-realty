"use client";

import React, { useEffect, useRef, useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blueprint from "../../../../components/Blueprint";
import { getProject } from "../../../../data/projects";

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

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const project = getProject(resolvedParams.slug);

  if (!project) return notFound();

  const [activeConfigIndex, setActiveConfigIndex] = useState(0);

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

  // Journey scroll fill
  const journeyRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!journeyRef.current || !fillRef.current || !project.journey.length) return;
    
    const onJourneyScroll = () => {
      const journey = journeyRef.current;
      const fill = fillRef.current;
      if (!journey || !fill) return;

      const rect = journey.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height;
      const progressed = Math.min(Math.max(vh * 0.6 - rect.top, 0), total);
      fill.style.height = progressed + 'px';
      
      const steps = journey.querySelectorAll('.journey-step');
      steps.forEach((step: Element) => {
        const sTop = (step as HTMLElement).offsetTop;
        if (progressed >= sTop) step.classList.add('on');
        else step.classList.remove('on');
      });
    };
    
    onJourneyScroll();
    window.addEventListener('scroll', onJourneyScroll, { passive: true });
    return () => window.removeEventListener('scroll', onJourneyScroll);
  }, [project.journey.length]);

  return (
    <>
      {/* ============ CINEMATIC INTRO ============ */}
      <section className="page-banner" style={{ minHeight: '88vh' }}>
        <img src={project.heroImage} alt={project.name} />
        <Blueprint cols={10} rows={5} />
        <div className="page-banner-inner">
          <span className="eyebrow">{project.statusText}</span>
          <h1 className="h-xl mt-24">{project.name}</h1>
          <div className="flex-between mt-24" style={{ alignItems: 'flex-end' }}>
            <p className="body-lg" style={{ color: '#B7B6AF' }}>{project.location}</p>
            <p className="body-lg" style={{ color: '#B7B6AF', fontStyle: 'italic', maxWidth: '32ch' }}>
              "{project.shortDescription}"
            </p>
          </div>
        </div>
      </section>

      {/* ============ OVERVIEW ============ */}
      <section className="section">
        <div className="wrap grid-12 overview-cols">
          <Reveal className="ov-label"><span className="eyebrow">About the Project</span></Reveal>
          <Reveal className="ov-body">
            <p className="body-lg" style={{ fontSize: '19px' }}>{project.overview}</p>
          </Reveal>
          <Reveal className="ov-meta">
            <div className="meta-row"><span>Type</span><span>{project.type}</span></div>
            <div className="meta-row"><span>Total Area</span><span>{project.area}</span></div>
            <div className="meta-row"><span>Status</span><span>{project.statusText}</span></div>
            <div className="meta-row"><span>Possession</span><span>{project.possession}</span></div>
            <div className="meta-row"><span>RERA</span><span>{project.rera}</span></div>
          </Reveal>
        </div>
      </section>

      {/* ============ HIGHLIGHTS ============ */}
      {project.highlights.length > 0 && (
        <section className="section-tight" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
          <div className="wrap">
            <div className="grid-12 stagger">
              {project.highlights.map((h, i) => (
                <Reveal key={i} style={{ gridColumn: 'span 3' }} delay={i * 90}>
                  <span className="eyebrow" style={{ display: 'block', marginBottom: '8px' }}>{h.title}</span>
                  <p className="body-lg" style={{ fontSize: '14px' }}>{h.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ AMENITIES ============ */}
      {project.amenities.length > 0 && (
        <section className="section dark">
          <div className="wrap">
            <Reveal><span className="eyebrow">Amenities</span></Reveal>
            <Reveal><h2 className="h-lg mt-16">Everything designed around you.</h2></Reveal>
            <div className="amenity-list mt-64 stagger">
              {project.amenities.map((am, i) => (
                <Reveal key={i} className="amenity-row" delay={i * 90}>
                  <span className="amenity-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>{am}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ FLOOR PLANS / CONFIGURATIONS ============ */}
      {project.configurations.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Reveal><span className="eyebrow">Configurations</span></Reveal>
            <Reveal><h2 className="h-lg mt-16">Choose your layout.</h2></Reveal>

            <div className="config-tabs mt-48">
              {project.configurations.map((cfg, i) => (
                <button key={i} className={activeConfigIndex === i ? 'active' : ''} onClick={() => setActiveConfigIndex(i)}>
                  {cfg.name}
                </button>
              ))}
            </div>

            <div className="config-panel">
              <div className="config-plan-img">
                {project.configurations.map((cfg, i) => (
                  <img key={i} className={activeConfigIndex === i ? 'show' : ''} src={cfg.image} alt={cfg.name} style={{ display: activeConfigIndex === i ? 'block' : 'none', opacity: activeConfigIndex === i ? 1 : 0 }} />
                ))}
              </div>
              <div>
                {project.configurations.map((cfg, i) => (
                  <div key={i} className="config-detail" style={{ display: activeConfigIndex === i ? 'block' : 'none' }}>
                    <h3 className="h-md">{cfg.name}</h3>
                    <div className="config-detail-row"><span>Area</span><span>{cfg.area}</span></div>
                    <div className="config-detail-row"><span>Configuration</span><span>{cfg.details}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============ GALLERY ============ */}
      {project.gallery.length > 0 && (
        <section className="section-tight">
          <Reveal className="wrap"><span className="eyebrow">Gallery</span></Reveal>
          <div className="mt-48 hgallery-wrap">
            <div className="hgallery" ref={galleryRef}>
              {project.gallery.map((g, i) => (
                <div key={i} className="hg-item reveal-img">
                  <img src={g.image} alt="" />
                  <span className="hg-cap">{String(i + 1).padStart(2, '0')} / {g.caption}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ PROJECT JOURNEY ============ */}
      {project.journey.length > 0 && (
        <section className="section dark">
          <div className="wrap" style={{ maxWidth: '900px' }}>
            <Reveal><span className="eyebrow">Project Journey</span></Reveal>
            <Reveal><h2 className="h-lg mt-16">From vision to delivery.</h2></Reveal>
            <div className="journey-track mt-64" ref={journeyRef}>
              <div className="fill" ref={fillRef}></div>
              {project.journey.map((j, i) => (
                <div key={i} className={`journey-step ${j.active ? 'on' : ''}`}>
                  <span className="eyebrow">{j.label}</span>
                  <h4 className="h-sm" style={{ color: '#fff' }}>{j.title}</h4>
                  <p className="tl-desc mt-8" style={{ color: '#9A9992' }}>{j.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ LOCATION ============ */}
      {project.nearby.length > 0 && (
        <section className="section">
          <div className="wrap split-media">
            <Reveal className="reveal-img" style={{ aspectRatio: '4/3', background: 'var(--stone)', position: 'relative' }}>
              <Blueprint cols={6} rows={4} style={{ opacity: 1 }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: '12px', letterSpacing: '.14em', textTransform: 'uppercase' }}>
                Map placeholder
              </div>
            </Reveal>
            <div>
              <Reveal><span className="eyebrow">Location</span></Reveal>
              <Reveal><h2 className="h-lg mt-16">{project.location.split('—')[0]?.trim() || "Location"}</h2></Reveal>
              <div className="mt-32">
                {project.nearby.map((n, i) => (
                  <Reveal key={i} className="nearby-row"><span>{n.name}</span><span>{n.distance}</span></Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============ CONTACT CTA ============ */}
      <section className="cta-section">
        <div className="cta-bg" style={{ backgroundImage: `linear-gradient(180deg, rgba(11,13,16,.55), rgba(11,13,16,.86)), url('${project.heroImage}')` }}></div>
        <Blueprint cols={6} rows={3} showTicks={false} />
        <div className="cta-inner">
          <span className="eyebrow center" style={{ justifyContent: 'center' }}>Interested in This Project?</span>
          <h2 className="h-xl mt-24" style={{ fontSize: 'clamp(32px,4.4vw,58px)' }}>Speak with our team about availability & specifications.</h2>
          <div className="cta-btns">
            <Link href="mailto:sales@kamatrealty.com" className="btn btn-fill">Enquire Now
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </Link>
            <Link href="tel:+918767030983" className="btn btn-line" style={{ borderColor: 'rgba(255,255,255,.5)', color: '#fff' }}>Call Us</Link>
            <Link href="/#projects" className="btn btn-line" style={{ borderColor: 'rgba(255,255,255,.5)', color: '#fff' }}>View All Projects</Link>
          </div>
        </div>
      </section>
    </>
  );
}
