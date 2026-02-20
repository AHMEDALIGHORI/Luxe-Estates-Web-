import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GlassSphere from './GlassSphere';
import './Hero.css';

export default function Hero() {
    const heroRef = useRef(null);
    const headlineRef = useRef(null);
    const subRef = useRef(null);
    const ctaRef = useRef(null);
    const statsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 2.8 });

            // Headline words stagger
            const words = headlineRef.current.querySelectorAll('.hero-word');
            tl.fromTo(
                words,
                { y: 80, opacity: 0, rotateX: -30 },
                {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power3.out',
                }
            );

            tl.fromTo(
                subRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
                '-=0.5'
            );

            tl.fromTo(
                ctaRef.current.children,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out' },
                '-=0.4'
            );

            tl.fromTo(
                statsRef.current.children,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' },
                '-=0.3'
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="hero">
            <div className="hero-canvas-bg">
                <GlassSphere />
            </div>

            <div className="hero-gradient-overlay" />

            <div className="hero-content container">
                <div className="hero-text">
                    <div className="hero-badge">
                        <span className="badge-dot" />
                        Award-Winning Architecture
                    </div>

                    <h1 ref={headlineRef} className="hero-headline">
                        <span className="hero-word">Where</span>{' '}
                        <span className="hero-word hero-word-accent">Luxury</span>{' '}
                        <span className="hero-word">Meets</span>
                        <br />
                        <span className="hero-word">Modern</span>{' '}
                        <span className="hero-word hero-word-accent">Living</span>
                    </h1>

                    <p ref={subRef} className="hero-sub">
                        Discover exquisite properties crafted with precision and passion.
                        We transform spaces into extraordinary living experiences through
                        innovative design and timeless elegance.
                    </p>

                    <div ref={ctaRef} className="hero-cta">
                        <a href="#properties" className="glass-button-solid">
                            Explore Properties
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <a href="#contact" className="glass-button">
                            Book a Tour
                        </a>
                    </div>
                </div>

                <div ref={statsRef} className="hero-stats">
                    <div className="stat">
                        <span className="stat-number">500+</span>
                        <span className="stat-label">Homes Built</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat">
                        <span className="stat-number">15+</span>
                        <span className="stat-label">Years Experience</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat">
                        <span className="stat-number">98%</span>
                        <span className="stat-label">Client Satisfaction</span>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-indicator">
                <div className="scroll-line" />
                <span>Scroll to explore</span>
            </div>
        </section>
    );
}
