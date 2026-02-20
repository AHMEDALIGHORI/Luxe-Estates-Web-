import { useState, useRef, useEffect, useCallback } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        id: 1,
        name: 'Alexander Mitchell',
        role: 'CEO, Vertex Capital',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
        text: 'Luxe Estates transformed our vision into a masterpiece. The attention to detail in every corner of our home is nothing short of extraordinary. They don\'t just build houses — they craft living experiences.',
        rating: 5,
    },
    {
        id: 2,
        name: 'Sophia Chen',
        role: 'Interior Designer',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80',
        text: 'As a designer myself, I have incredibly high standards. Luxe Estates exceeded every one of them. The blend of modern architecture and warm livability in our lake house is absolutely perfect.',
        rating: 5,
    },
    {
        id: 3,
        name: 'James & Rachel Foster',
        role: 'Homeowners',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
        text: 'From the first consultation to the moment we walked through our front door, the experience was seamless. Our smart home is everything we dreamed of and more. Truly a five-star service.',
        rating: 5,
    },
    {
        id: 4,
        name: 'Victoria Okafor',
        role: 'Tech Entrepreneur',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
        text: 'The sustainability features integrated into our home are remarkable. Solar integration, smart water systems, and eco-friendly materials — all without compromising on luxury. Bravo!',
        rating: 5,
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const [parent] = useAutoAnimate({ duration: 500, easing: 'ease-out' });
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const intervalRef = useRef(null);

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
    }, []);

    const goTo = useCallback((index) => {
        setCurrent(index);
    }, []);

    // Auto-rotate
    useEffect(() => {
        intervalRef.current = setInterval(next, 5000);
        return () => clearInterval(intervalRef.current);
    }, [next]);

    // Reset interval on manual change
    const handleDotClick = (index) => {
        clearInterval(intervalRef.current);
        goTo(index);
        intervalRef.current = setInterval(next, 5000);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headerRef.current,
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

    const t = testimonials[current];

    return (
        <section id="testimonials" ref={sectionRef} className="testimonials-section">
            <div className="container">
                <div ref={headerRef} className="testimonials-header">
                    <span className="section-label">Client Stories</span>
                    <h2 className="section-title">Trusted by Discerning<br />Homeowners</h2>
                </div>

                <div className="testimonial-wrapper">
                    <div ref={parent} className="testimonial-card glass-card">
                        <div key={t.id} className="testimonial-content">
                            <div className="testimonial-stars">
                                {Array.from({ length: t.rating }, (_, i) => (
                                    <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)" stroke="none">
                                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                                    </svg>
                                ))}
                            </div>
                            <blockquote className="testimonial-text">"{t.text}"</blockquote>
                            <div className="testimonial-author">
                                <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                                <div>
                                    <div className="testimonial-name">{t.name}</div>
                                    <div className="testimonial-role">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="testimonial-dots">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                className={`dot ${i === current ? 'active' : ''}`}
                                onClick={() => handleDotClick(i)}
                                aria-label={`Go to testimonial ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
