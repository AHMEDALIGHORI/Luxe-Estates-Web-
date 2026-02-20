import { useRef, useEffect } from 'react';
import { useParallax } from 'react-scroll-parallax';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Gallery.css';

gsap.registerPlugin(ScrollTrigger);

const images = [
    { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80', alt: 'Modern kitchen', speed: -8 },
    { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80', alt: 'Living room', speed: 12 },
    { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80', alt: 'Master bedroom', speed: -5 },
    { src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80', alt: 'Bathroom', speed: 10 },
    { src: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600&q=80', alt: 'Garden', speed: -10 },
    { src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80', alt: 'Exterior', speed: 7 },
];

function ParallaxImage({ src, alt, speed, index }) {
    const { ref } = useParallax({ speed });

    return (
        <div ref={ref} className={`gallery-item gallery-item-${index}`}>
            <div className="gallery-img-wrap">
                <img src={src} alt={alt} loading="lazy" />
                <div className="gallery-img-overlay">
                    <span className="gallery-img-label">{alt}</span>
                </div>
            </div>
        </div>
    );
}

export default function Gallery() {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);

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

    return (
        <section id="gallery" ref={sectionRef} className="gallery-section">
            <div className="container">
                <div ref={headerRef} className="gallery-header">
                    <span className="section-label">Portfolio</span>
                    <h2 className="section-title">Interior Masterpieces</h2>
                    <p className="section-subtitle">
                        Explore our curated collection of award-winning interiors,
                        each crafted with meticulous attention to detail.
                    </p>
                </div>

                <div className="gallery-grid">
                    {images.map((img, i) => (
                        <ParallaxImage key={i} {...img} index={i} />
                    ))}
                </div>
            </div>

            {/* Floating decorative shapes with parallax */}
            <div className="gallery-deco gallery-deco-1" />
            <div className="gallery-deco gallery-deco-2" />
        </section>
    );
}
