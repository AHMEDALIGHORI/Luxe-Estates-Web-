import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Properties.css';

gsap.registerPlugin(ScrollTrigger);

const properties = [
    {
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
        title: 'The Glass Pavilion',
        location: 'Beverly Hills, CA',
        price: '$12.5M',
        beds: 5,
        baths: 6,
        sqft: '8,200',
    },
    {
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        title: 'Modern Lake House',
        location: 'Lake Tahoe, NV',
        price: '$8.9M',
        beds: 4,
        baths: 5,
        sqft: '6,400',
    },
    {
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        title: 'Sunset Estate',
        location: 'Malibu, CA',
        price: '$15.2M',
        beds: 6,
        baths: 7,
        sqft: '10,500',
    },
    {
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
        title: 'Sky Penthouse',
        location: 'Manhattan, NY',
        price: '$22.8M',
        beds: 4,
        baths: 5,
        sqft: '7,800',
    },
    {
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        title: 'Forest Retreat',
        location: 'Aspen, CO',
        price: '$9.5M',
        beds: 5,
        baths: 4,
        sqft: '5,900',
    },
];

export default function Properties() {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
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

            // Horizontal scroll
            const track = trackRef.current;
            const cards = track.querySelectorAll('.property-card');
            const totalWidth = track.scrollWidth - window.innerWidth;

            gsap.to(track, {
                x: -totalWidth,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: `+=${totalWidth}`,
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                },
            });

            // Card reveal stagger
            cards.forEach((card, i) => {
                gsap.fromTo(
                    card,
                    { scale: 0.9, opacity: 0.5 },
                    {
                        scale: 1,
                        opacity: 1,
                        duration: 0.5,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: gsap.getById && null,
                            start: 'left 80%',
                            end: 'left 30%',
                            scrub: true,
                            horizontal: true,
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="properties" ref={sectionRef} className="properties-section">
            <div ref={headerRef} className="properties-header container">
                <div>
                    <span className="section-label">Featured Collection</span>
                    <h2 className="section-title">Exceptional Properties</h2>
                </div>
                <p className="section-subtitle">
                    Handpicked luxury residences that define the pinnacle of modern architecture and design.
                </p>
            </div>

            <div ref={trackRef} className="properties-track">
                {properties.map((prop, i) => (
                    <div key={i} className="property-card glass-card">
                        <div className="property-image-wrap">
                            <img src={prop.image} alt={prop.title} loading="lazy" />
                            <div className="property-price-tag">{prop.price}</div>
                        </div>
                        <div className="property-info">
                            <h3 className="property-title">{prop.title}</h3>
                            <p className="property-location">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                {prop.location}
                            </p>
                            <div className="property-specs">
                                <span>{prop.beds} Beds</span>
                                <span className="spec-dot">·</span>
                                <span>{prop.baths} Baths</span>
                                <span className="spec-dot">·</span>
                                <span>{prop.sqft} sqft</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
