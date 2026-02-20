import { useEffect, useRef } from 'react';
import { Fade, Slide } from 'react-awesome-reveal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9,22 9,12 15,12 15,22" />
            </svg>
        ),
        title: 'Luxury Design',
        description: 'Bespoke architectural designs that blend contemporary aesthetics with timeless elegance, creating spaces that inspire and elevate daily living.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        ),
        title: 'Smart Homes',
        description: 'Integrate cutting-edge technology into every corner. From automated lighting to climate control, experience the future of intelligent living.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: 'Premium Build',
        description: 'Uncompromising construction quality using sustainably sourced materials and master craftsmanship, backed by our 25-year structural guarantee.',
    },
];

export default function Services() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.services-header',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="services" ref={sectionRef} className="services-section">
            <div className="container">
                <div className="services-header">
                    <span className="section-label">What We Do</span>
                    <h2 className="section-title">Crafting Extraordinary<br />Living Spaces</h2>
                    <p className="section-subtitle">
                        From concept to completion, we deliver premium residential experiences
                        that redefine modern luxury.
                    </p>
                </div>

                <div className="services-grid">
                    <Fade cascade damping={0.15} triggerOnce>
                        {services.map((service, index) => (
                            <div key={index} className="service-card glass-card">
                                <div className="service-icon-wrap">
                                    <div className="service-icon">{service.icon}</div>
                                    <div className="service-icon-glow" />
                                </div>
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-desc">{service.description}</p>
                                <div className="service-link">
                                    Learn More
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </Fade>
                </div>
            </div>
        </section>
    );
}
