import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import './FloatingNav.css';

const navItems = [
    {
        label: 'Services', href: '#services', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9,22 9,12 15,12 15,22" />
            </svg>
        )
    },
    {
        label: 'Properties', href: '#properties', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
            </svg>
        )
    },
    {
        label: 'Gallery', href: '#gallery', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21,15 16,10 5,21" />
            </svg>
        )
    },
    {
        label: 'Reviews', href: '#testimonials', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        )
    },
    {
        label: 'Contact', href: '#contact', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        )
    },
];

export default function FloatingNav() {
    const [open, setOpen] = useState(false);
    const itemsRef = useRef([]);
    const bgRef = useRef(null);
    const orbitRef = useRef(null); // for the continuous rotation tween
    const orbitAngle = useRef({ value: 0 });

    useEffect(() => {
        const count = navItems.length;
        const angleRange = 150;
        const startAngle = -90 - angleRange / 2;
        const radius = 120;

        if (open) {
            // Kill any existing orbit
            if (orbitRef.current) orbitRef.current.kill();
            orbitAngle.current.value = 0;

            // Animate items out in a fan/arc with rotation
            itemsRef.current.forEach((el, i) => {
                if (!el) return;
                const angle = startAngle + (angleRange / (count - 1)) * i;
                const rad = (angle * Math.PI) / 180;
                const x = Math.cos(rad) * radius;
                const y = Math.sin(rad) * radius;

                gsap.fromTo(
                    el,
                    { x: 0, y: 0, scale: 0, opacity: 0, rotation: -180 },
                    {
                        x,
                        y,
                        scale: 1,
                        opacity: 1,
                        rotation: 0,
                        duration: 0.5,
                        delay: i * 0.06,
                        ease: 'back.out(1.7)',
                    }
                );
            });

            // Start continuous orbit rotation after expand completes
            const orbitTween = gsap.to(orbitAngle.current, {
                value: 360,
                duration: 12,
                repeat: -1,
                ease: 'none',
                delay: 0.5,
                onUpdate: () => {
                    const offset = orbitAngle.current.value;
                    itemsRef.current.forEach((el, i) => {
                        if (!el) return;
                        const baseAngle = startAngle + (angleRange / (count - 1)) * i;
                        const currentAngle = baseAngle + offset;
                        const rad = (currentAngle * Math.PI) / 180;
                        const x = Math.cos(rad) * radius;
                        const y = Math.sin(rad) * radius;
                        gsap.set(el, { x, y });
                    });
                },
            });
            orbitRef.current = orbitTween;

            // Backdrop
            gsap.to(bgRef.current, { opacity: 1, duration: 0.3 });
        } else {
            // Kill orbit
            if (orbitRef.current) {
                orbitRef.current.kill();
                orbitRef.current = null;
            }

            // Collapse with reverse spin
            itemsRef.current.forEach((el, i) => {
                if (!el) return;
                gsap.to(el, {
                    x: 0,
                    y: 0,
                    scale: 0,
                    opacity: 0,
                    rotation: 180,
                    duration: 0.3,
                    delay: i * 0.03,
                    ease: 'power2.in',
                });
            });
            gsap.to(bgRef.current, { opacity: 0, duration: 0.25 });
        }

        return () => {
            if (orbitRef.current) orbitRef.current.kill();
        };
    }, [open]);

    const handleNavigate = (href) => {
        setOpen(false);
        setTimeout(() => {
            const el = document.querySelector(href);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    };

    return (
        <>
            {/* Backdrop overlay */}
            <div
                ref={bgRef}
                className="fab-backdrop"
                onClick={() => setOpen(false)}
            />

            <div className="fab-container">
                {/* Child circles */}
                {navItems.map((item, i) => (
                    <button
                        key={item.label}
                        ref={(el) => (itemsRef.current[i] = el)}
                        className="fab-item"
                        onClick={() => handleNavigate(item.href)}
                        aria-label={item.label}
                    >
                        <span className="fab-item-icon">{item.icon}</span>
                        <span className="fab-item-tooltip">{item.label}</span>
                    </button>
                ))}

                {/* Main FAB */}
                <button
                    className={`fab-main ${open ? 'active' : ''}`}
                    onClick={() => setOpen(!open)}
                    aria-label="Navigation menu"
                >
                    <span className="fab-main-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                        </svg>
                    </span>
                    <span className="fab-main-close">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </span>
                </button>
            </div>
        </>
    );
}
