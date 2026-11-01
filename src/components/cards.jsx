"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis } from "lenis/react";
import AnimatedCopy from "@/components/AnimatedCopy"; 

export default function Home() {
  const lenisRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);

    const lenis = lenisRef.current?.lenis;
    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    const smoothStep = (p) => p * p * (3 - 2 * p);

    if (typeof window !== "undefined" && window.innerWidth > 1000) {
      ScrollTrigger.create({
        trigger: ".hero",
        start: "top top",
        end: "75% top",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const heroCardsContainerOpacity = gsap.utils.interpolate(1, 0.5, smoothStep(progress));
          gsap.set(".hero-cards", { opacity: heroCardsContainerOpacity });

          ["#hero-card-1", "#hero-card-2", "#hero-card-3"].forEach((cardId, index) => {
            const delay = index * 0.9;
            const cardProgress = gsap.utils.clamp(0, 1, (progress - delay * 0.1) / (1 - delay * 0.1));
            const y = gsap.utils.interpolate("0%", "350%", smoothStep(cardProgress));
            const scale = gsap.utils.interpolate(1, 0.75, smoothStep(cardProgress));
            let x = "0%";
            let rotation = 0;
            if (index === 0) {
              x = gsap.utils.interpolate("0%", "90%", smoothStep(cardProgress));
              rotation = gsap.utils.interpolate(0, -15, smoothStep(cardProgress));
            } else if (index === 2) {
              x = gsap.utils.interpolate("0%", "-90%", smoothStep(cardProgress));
              rotation = gsap.utils.interpolate(0, 15, smoothStep(cardProgress));
            }
            gsap.set(cardId, { y, x, rotation, scale });
          });
        },
      });

      ScrollTrigger.create({
        trigger: ".services",
        start: "top top",
        end: `+=${window.innerHeight * 4}px`,
        pin: ".services",
        pinSpacing: true,
      });

      ScrollTrigger.create({
        trigger: ".services",
        start: "top top",
        end: `+=${window.innerHeight * 4}px`,
        onLeave: () => {
          const servicesSection = document.querySelector(".services");
          if (!servicesSection) return;
          const servicesRect = servicesSection.getBoundingClientRect();
          const servicesTop = window.pageYOffset + servicesRect.top;
          gsap.set(".cards", { position: "absolute", top: servicesTop, left: 0, width: "100vw", height: "100vh" });
        },
        onEnterBack: () => {
          gsap.set(".cards", { position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh" });
        },
      });

      ScrollTrigger.create({
        trigger: ".services",
        start: "top bottom",
        end: `+=${window.innerHeight * 4}`,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const headerProgress = gsap.utils.clamp(0, 1, progress / 0.9);
          const headerY = gsap.utils.interpolate("400%", "0%", smoothStep(headerProgress));
          gsap.set(".services-header", { y: headerY });

          ["#card-1", "#card-2", "#card-3"].forEach((cardId, index) => {
            const delay = index * 0.5;
            const cardProgress = gsap.utils.clamp(0, 1, (progress - delay * 0.1) / (0.9 - delay * 0.1));
            let y;
            if (cardProgress < 0.4) {
              const normalized = cardProgress / 0.4;
              y = gsap.utils.interpolate("-100%", "50%", smoothStep(normalized));
            } else if (cardProgress < 0.6) {
              const normalized = (cardProgress - 0.4) / 0.2;
              y = gsap.utils.interpolate("50%", "0%", smoothStep(normalized));
            } else {
              y = "0%";
            }

            let scale;
            if (cardProgress < 0.4) {
              const normalized = cardProgress / 0.4;
              scale = gsap.utils.interpolate(0.25, 0.75, smoothStep(normalized));
            } else if (cardProgress < 0.6) {
              const normalized = (cardProgress - 0.4) / 0.2;
              scale = gsap.utils.interpolate(0.75, 1, smoothStep(normalized));
            } else {
              scale = 1;
            }

            let opacity;
            if (cardProgress < 0.2) {
              const normalized = cardProgress / 0.2;
              opacity = smoothStep(normalized);
            } else {
              opacity = 1;
            }

            let x, rotate, rotationY;
            if (cardProgress < 0.6) {
              x = index === 0 ? "100%" : index === 1 ? "0%" : "-100%";
              rotate = index === 0 ? -5 : index === 1 ? 0 : 5;
              rotationY = 0;
            } else if (cardProgress < 1) {
              const normalized = (cardProgress - 0.6) / 0.4;
              x = gsap.utils.interpolate(index === 0 ? "100%" : index === 1 ? "0%" : "-100%", "0%", smoothStep(normalized));
              rotate = gsap.utils.interpolate(index === 0 ? -5 : index === 1 ? 0 : 5, 0, smoothStep(normalized));
              rotationY = smoothStep(normalized) * 180;
            } else {
              x = "0%";
              rotate = 0;
              rotationY = 180;
            }

            gsap.set(cardId, { opacity, y, x, rotate, scale });
            const innerCardEl = document.querySelector(`${cardId} .flip-card-inner`);
            if (innerCardEl) gsap.set(innerCardEl, { rotationY });
          });
        },
      });
    }

    return () => {
      gsap.ticker.remove(update);
      lenis?.off("scroll", onLenisScroll);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <>
      {/* Lenis root is provided globally in Menu for smooth scroll */}
      {/* Empty style block for you to add CSS later */}
      <style jsx global>{`
        :root {
  --dark: #000;
  --light: #f9f4eb;
  --light2: #f0ece5;
  --accent-1: #e5d9f6;
  --accent-2: #ffd2f3;
  --accent-3: #fcdca6;
}
      `}</style>
      <style jsx>{`
      @import url("https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap");



* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "DM Sans";
}

h1 {
  font-size: 1.5rem;
  font-weight: 500;
}

p {
  font-size: 1.1rem;
  font-weight: 500;
}

span {
  text-transform: uppercase;
  font-family: "DM Mono";
  font-size: 0.75rem;
  font-weight: 500;
}

nav {
  position: fixed;
  width: 100vw;
  padding: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 2;
}

.logo span,
.menu-btn span {
  font-size: 0.8rem;
  padding: 0.75rem;
  border-radius: 0.25rem;
}

.logo span {
  background-color: var(--dark);
  color: var(--light);
}

.menu-btn span {
  background-color: var(--light2);
  color: var(--dark);
}

section {
  position: relative;
  width: 100vw;
  height: 100svh;
  padding: 2rem;
  overflow: hidden;
}

.hero {
  background-color: var(--light);
  color: var(--dark);
}

/* Centered tagline above hero cards */
.hero-tagline {
  position: absolute;
  top: 12%;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  width: min(90%, 800px);
  font-weight: 700;
  letter-spacing: -0.005em;
  text-transform: uppercase;
  font-size: clamp(1.25rem, 1.8vw + 0.75rem, 2.25rem);
  z-index: 1;
}

/* Intro two-column layout */
.intro-grid {
  position: absolute;
  top: 10%;
  left: 50%;
  transform: translateX(-50%);
  width: min(95%, 1200px);
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: clamp(1rem, 4vw, 4rem);
  align-items: start;
  z-index: 1;
}

.intro-left h1 {
  font-size: clamp(1.75rem, 3.5vw + 1rem, 3rem);
  line-height: 1.25;
  font-weight: 600; /* lighter than bold */
  letter-spacing: -0.01em;
}

.intro-right p {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #222;
}

.intro-circle {
  margin-top: clamp(1rem, 3vw, 2rem);
  width: clamp(120px, 10vw + 60px, 160px);
  height: clamp(120px, 10vw + 60px, 160px);
  border-radius: 50%;
  background: #121316;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
  font-weight: 600;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
}

@media (max-width: 1000px) {
  .intro-grid {
    top: 8%;
    grid-template-columns: 1fr;
  }
}

/* Use intro grid inside the about section (static flow) */
.about .intro-grid {
  position: relative;
  top: 0;
  left: auto;
  transform: none;
  margin: 0 auto;
  padding: 2rem 0;
}

.about .intro-right {
  margin-top: clamp(2.5rem, 5.5vw, 4.5rem);
}

.about .intro-right p {
  color: #2a2a2a; /* better contrast on light glass bg */
}

@media (max-width: 1000px) {
  .about .intro-right {
    margin-top: 1.5rem;
  }
}

/* Small heading for subsections inside About */
.panel-title {
  font-size: clamp(1rem, 0.7vw + 0.9rem, 1.25rem);
  font-weight: 800;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  margin: 0.25rem 0 0.5rem;
  color: #141414;
}

/* Story timeline styles */
.story-timeline {
margin-top: 1rem;
background: rgba(255,255,255,0.6);
border: 1px solid rgba(20,20,20,0.08);
border-radius: 16px;
padding: clamp(12px, 2vw, 20px);
backdrop-filter: blur(10px) saturate(120%);
box-shadow: 0 10px 30px rgba(0,0,0,0.06);
}

.story-item {
display: grid;
grid-template-columns: auto 150px 1fr;
gap: 1.25rem;
align-items: start;
padding: 14px 8px;
border-bottom: 1px solid rgba(20,20,20,0.06);
}
.story-item:last-child { border-bottom: none; }

.story-item .dot {
width: 10px;
height: 10px;
margin-top: 6px;
border-radius: 50%;
background: #8b5cf6; /* soft purple */
box-shadow: 0 0 0 4px rgba(139,92,246,0.15);
}

.story-item .year {
font-family: "DM Mono", monospace;
font-size: 0.8rem;
letter-spacing: 0.03em;
color: rgba(20,20,20,0.6);
padding-top: 2px;
white-space: nowrap;
}

.story-copy .title {
font-weight: 700;
letter-spacing: -0.01em;
margin-bottom: 4px;
color: #141414;
}

.story-copy .desc {
  color: rgba(20,20,20,0.75);
  font-size: 0.95rem;
  line-height: 1.5;
}

@media (max-width: 1000px) {
  .story-item {
    grid-template-columns: auto 135px 1fr;
    gap: 0.75rem;
  }
  .story-item .year {
    font-size: 0.75rem;
    white-space: nowrap;
  }
  .story-copy .desc { font-size: 0.9rem; }
}

@media (max-width: 560px) {
  .story-item {
    grid-template-columns: auto 1fr;
    gap: 0.25rem 0.75rem;
  }
  .story-item .year {
    grid-column: 2;
    font-size: 0.75rem;
    white-space: normal;
  }
  .story-item .story-copy {
    grid-column: 2;
  }
}

/* Scroll down indicator (restored) */
.scroll-indicator {
  position: absolute;
  bottom: 12rem;
  left: 50%;
  transform: translateX(-50%);
  width: 180px; /* small width */
  text-align: center;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--dark);
  opacity: 0.9;
  z-index: 0;
  pointer-events: none;
}

.scroll-indicator .arrow {
  display: block;
  margin-top: 0.35rem;
  font-size: 1.15rem;
  animation: bump 1.2s ease-in-out infinite;
}

@keyframes bump {
  0% { transform: translateY(0); }
  50% { transform: translateY(6px); }
  100% { transform: translateY(0); }
}

.about,
.outro {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--dark);
  color: var(--light);
}

/* Override: make the about section white with dark text */
.about {
  background-color: rgba(255,255,255,0.7);
  color: #141414;
  backdrop-filter: blur(10px) saturate(120%);
  display: block;       /* allow content to flow */
  height: auto;         /* override section's 100svh */
  min-height: auto;
  padding: 2rem 0 3rem; /* breathing room */
}

.hero-cards {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 35%;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.hero-cards .card {
  flex: 1;
  position: relative;
  aspect-ratio: 5/7;
  padding: 0.75rem;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-title {
  width: 100%;
  display: flex;
  justify-content: space-between;
}

.hero-cards .card span {
  font-size: 0.7rem;
}

.hero-cards .card#hero-card-1 {
  background-color: var(--accent-1);
  transform-origin: top right;
  z-index: 2;
}

.hero-cards .card#hero-card-2 {
  background-color: var(--accent-2);
  z-index: 1;
}

.hero-cards .card#hero-card-3 {
  background-color: var(--accent-3);
  transform-origin: top left;
  z-index: 0;
}

.services {
  padding: 8rem 2rem;
}

.services-header {
  position: relative;
  width: 100%;
  text-align: center;
  transform: translateY(400%);
  will-change: transform;
}

.cards {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100svh;
  display: flex;
  justify-content: center;
  z-index: -1;
  background-color: var(--light);
}

.cards-container {
  position: relative;
  width: 75%;
  height: 100%;
  margin-top: 4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4rem;
}

.cards-container .card {
  flex: 1;
  position: relative;
  aspect-ratio: 5/7;
  perspective: 1000px;
}

.cards-container .card .card-wrapper {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  animation: floating 2s infinite ease-in-out;
}

@keyframes floating {
  0% {
    transform: translate(-50%, -50%);
  }
  50% {
    transform: translate(-50%, -55%);
  }
  100% {
    transform: translate(-50%, -50%);
  }
}

#card-1 .card-wrapper {
  animation-delay: 0;
}

#card-2 .card-wrapper {
  animation-delay: 0.25s;
}

#card-3 .card-wrapper {
  animation-delay: 0.5s;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 1rem;
  backface-visibility: hidden;
  overflow: hidden;
}

.flip-card-front {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

#card-1 .flip-card-front {
  background-color: var(--accent-1);
}

#card-2 .flip-card-front {
  background-color: var(--accent-2);
}

#card-3 .flip-card-front {
  background-color: var(--accent-3);
}

.flip-card-back {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  background-color: #fff;
  transform: rotateY(180deg);
}

.card-copy {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.card-copy p {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  background-color: var(--light2);
  border-radius: 0.25rem;
}

.cards #card-1 {
  transform: translateX(100%) translateY(-100%) rotate(-5deg) scale(0.25);
  z-index: 2;
}

.cards #card-2 {
  transform: translateX(0%) translateY(-100%) rotate(0deg) scale(0.25);
  z-index: 1;
}

.cards #card-3 {
  transform: translateX(-100%) translateY(-100%) rotate(5deg) scale(0.25);
  z-index: 0;
}

.cards .cards-container .card {
  opacity: 0;
}

.mobile-cards {
  display: none;
}

@media (max-width: 1000px) {
  .hero-cards {
    width: calc(100% - 4rem);
  }

  .services {
    min-height: 100svh;
    height: 100%;
  }

  .services-header {
    transform: translateY(0%);
  }

  .mobile-cards {
    display: block;
    height: 100%;
  }

  .mobile-cards .cards-container {
    width: calc(100% - 4rem);
    display: block;
    height: 100%;
    margin: 4rem auto;
  }

  .mobile-cards .cards-container .card {
    margin-bottom: 2rem;
  }

  .mobile-cards .cards-container .card-wrapper {
    animation: none;
  }

  .mobile-cards .card .flip-card-front {
    transform: rotateY(180deg);
  }

  .mobile-cards .flip-card-back {
    transform: rotateY(0deg);
  }
}

      `}</style>

      {/* <nav>
        <div className="logo"><span>Site Logo</span></div>
        <div className="menu-btn"><span>Menu</span></div>
      </nav> */}

      {/* Top-left big label */}
      <style jsx>{`
        .corner-hello {
          top: 2.5rem; /* margin from top */
          left: 1.25rem;
          z-index: 1000;
          pointer-events: none;
          font-family: "DM Sans", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
          color: #ffffff;
          mix-blend-mode: difference;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          margin-top: 2rem;
          margin-left: 2rem;
        }

        .corner-hello .hello {
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.04em;
          font-size: clamp(2rem, 6vw + 1rem, 6rem);
          text-transform: uppercase;
        }

        .corner-hello .name {
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.02em;
          font-size: clamp(1.25rem, 3.5vw + 0.5rem, 2.75rem);
        }

        @media (max-width: 600px) {
          .corner-hello {
            top: 1.25rem; /* margin from top on mobile */
            left: 0.75rem;
          }
        }
      `}</style>
      <div className="corner-hello">
        <div className="hello">HELLO !!</div>
        <div className="name">I’m Soumodeep</div>
      </div>

      <section className="hero">
        <div className="hero-tagline">WELCOME TO MY DEVELOPER PORTFOLIO</div>
        <div className="scroll-indicator">
          SCROLL DOWN
          <span className="arrow">↓</span>
        </div>
        <div className="hero-cards">
          <div className="card" id="hero-card-1">
            <div className="card-title">
              <span>Plan</span>
              <span>01</span>
            </div>
            <div className="card-title">
              <span>01</span>
              <span>Plan</span>
            </div>
          </div>

          <div className="card" id="hero-card-2">
            <div className="card-title">
              <span>Design</span>
              <span>02</span>
            </div>
            <div className="card-title">
              <span>02</span>
              <span>Design</span>
            </div>
          </div>

          <div className="card" id="hero-card-3">
            <div className="card-title">
              <span>Develop</span>
              <span>03</span>
            </div>
            <div className="card-title">
              <span>03</span>
              <span>Develop</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="intro-grid">
          <div className="intro-left">
            <AnimatedCopy>
            <h3 className="panel-title">Education</h3>
            <div id="personal-timeline" className="story-timeline">
              <div className="story-item">
                <span className="dot" />
                <span className="year">2022–2025</span>
                <div className="story-copy">
                  <div className="title">MAKAUT UNIVERSITY</div>
                  <div className="desc">Bachelor's Degree in Computer Application • George Group of College, Sealdah • CGPA: 7.2/10</div>
                </div>
              </div>
            </div>
            <h3 className="panel-title">Experience</h3>
            <div className="story-timeline">
              <div className="story-item">
                <span className="dot" />
                <span className="year">Dec 2025–Present</span>
                <div className="story-copy">
                  <div className="title">AI Systems Engineer · Pixxel Orbit</div>
                  <div className="desc">Hosted enterprise automation pipelines on AWS EC2 using Docker; built conversational voice assistants (Vapi AI) and production RAG pipelines.</div>
                </div>
              </div>
              <div className="story-item">
                <span className="dot" />
                <span className="year">Oct 2025–Mar 2026</span>
                <div className="story-copy">
                  <div className="title">Backend Developer · Fairpay Techworks (Remote)</div>
                  <div className="desc">Built FastAPI APIs with SQLAlchemy & Alembic; integrated Groq API for voice-to-text; standardized LLM prompt libraries and dynamic dashboards.</div>
                </div>
              </div>
              <div className="story-item">
                <span className="dot" />
                <span className="year">May 2025–Sep 2025</span>
                <div className="story-copy">
                  <div className="title">Full Stack Developer Intern · Growmint (Remote)</div>
                  <div className="desc">Built responsive production web applications using Next.js, React, Tailwind CSS, and MongoDB; crafted modular UI components with Redux.</div>
                </div>
              </div>
            </div>
            </AnimatedCopy>
          </div>
          <div className="intro-right">
            <AnimatedCopy>
            <p>
              End‑to‑end builds across an admin dashboard (role‑based tasks +
              progress), a 3‑in‑1 doctor platform, a real‑world law firm site,
              a full‑stack agency platform, and GSAP/3D motion work. Stack:
              Next.js, React, Node/Express, Firebase, MongoDB. Focus:
              performance, accessibility and smooth UX.
            </p>
            </AnimatedCopy>
            <div className="intro-circle">About me</div>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="services-header">
          <h1>Stuff I make so you don’t have to</h1>
        </div>

        <div className="mobile-cards">
          <div className="cards-container">
            <div className="card" id="mobile-card-1">
              <div className="card-wrapper">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="card-title">
                      <span>Plan</span>
                      <span>01</span>
                    </div>
                    <div className="card-title">
                      <span>01</span>
                      <span>Plan</span>
                    </div>
                  </div>
                  <div className="flip-card-back">
                    <div className="card-title">
                      <span>Plan</span>
                      <span>01</span>
                    </div>
                    <div className="card-copy">
                      <p>React.js</p>
                      <p>Next.js</p>
                      <p>Tailwind CSS</p>
                      <p>Redux</p>
                      <p>Framer Motion</p>
                      <p>GSAP</p>
                    </div>
                    <div className="card-title">
                      <span>01</span>
                      <span>Plan</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" id="mobile-card-2">
              <div className="card-wrapper">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="card-title">
                      <span>Design</span>
                      <span>02</span>
                    </div>
                    <div className="card-title">
                      <span>02</span>
                      <span>Design</span>
                    </div>
                  </div>
                  <div className="flip-card-back">
                    <div className="card-title">
                      <span>Design</span>
                      <span>02</span>
                    </div>
                    <div className="card-copy">
                      <p>Node.js</p>
                      <p>Express.js</p>
                      <p>FastAPI</p>
                      <p>REST APIs</p>
                      <p>Socket.IO</p>
                      <p>JWT Auth</p>
                    </div>
                    <div className="card-title">
                      <span>02</span>
                      <span>Design</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" id="mobile-card-3">
              <div className="card-wrapper">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="card-title">
                      <span>Develop</span>
                      <span>03</span>
                    </div>
                    <div className="card-title">
                      <span>03</span>
                      <span>Develop</span>
                    </div>
                  </div>
                  <div className="flip-card-back">
                    <div className="card-title">
                      <span>Develop</span>
                      <span>03</span>
                    </div>
                    <div className="card-copy">
                      <p>MongoDB</p>
                      <p>PostgreSQL</p>
                      <p>Firebase</p>
                      <p>Docker</p>
                      <p>AWS EC2</p>
                      <p>Vapi AI</p>
                    </div>
                    <div className="card-title">
                      <span>03</span>
                      <span>Develop</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cards">
        <div className="cards-container">
          <div className="card" id="card-1">
            <div className="card-wrapper">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <div className="card-title">
                    <span>Plan</span>
                    <span>01</span>
                  </div>
                  <div className="card-title">
                    <span>01</span>
                    <span>Plan</span>
                  </div>
                </div>
                <div className="flip-card-back">
                  <div className="card-title">
                    <span>Plan</span>
                    <span>01</span>
                  </div>
                  <div className="card-copy">
                    <p>React.js</p>
                    <p>Next.js</p>
                    <p>Tailwind CSS</p>
                    <p>Redux</p>
                    <p>Framer Motion</p>
                    <p>GSAP</p>
                  </div>
                  <div className="card-title">
                    <span>01</span>
                    <span>Plan</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card" id="card-2">
            <div className="card-wrapper">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <div className="card-title">
                    <span>Design</span>
                    <span>02</span>
                  </div>
                  <div className="card-title">
                    <span>02</span>
                    <span>Design</span>
                  </div>
                </div>
                <div className="flip-card-back">
                  <div className="card-title">
                    <span>Design</span>
                    <span>02</span>
                  </div>
                  <div className="card-copy">
                    <p>Node.js</p>
                    <p>Express.js</p>
                    <p>FastAPI</p>
                    <p>REST APIs</p>
                    <p>Socket.IO</p>
                    <p>JWT Auth</p>
                  </div>
                  <div className="card-title">
                    <span>02</span>
                    <span>Design</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card" id="card-3">
            <div className="card-wrapper">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <div className="card-title">
                    <span>Develop</span>
                    <span>03</span>
                  </div>
                  <div className="card-title">
                    <span>03</span>
                    <span>Develop</span>
                  </div>
                </div>
                <div className="flip-card-back">
                  <div className="card-title">
                    <span>Develop</span>
                    <span>03</span>
                  </div>
                  <div className="card-copy">
                    <p>MongoDB</p>
                    <p>PostgreSQL</p>
                    <p>Firebase</p>
                    <p>Docker</p>
                    <p>AWS EC2</p>
                    <p>Vapi AI</p>
                  </div>
                  <div className="card-title">
                    <span>03</span>
                    <span>Develop</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}