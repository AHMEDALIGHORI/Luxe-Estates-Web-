import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const navRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const nav = navRef.current;
        let lastScroll = 0;

        const handleScroll = () => {
            const currentScroll = window.scrollY;
            if (currentScroll > 80) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            if (currentScroll > lastScroll && currentScroll > 300) {
                gsap.to(nav, { y: -100, duration: 0.3, ease: 'power2.inOut' });
            } else {
                gsap.to(nav, { y: 0, duration: 0.3, ease: 'power2.inOut' });
            }
            lastScroll = currentScroll;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav ref={navRef} className="navbar glass-nav">
            <div className="navbar-inner container">
                <a href="#" className="nav-logo">
                    <span className="logo-bold">LUXE</span>
                    <span className="logo-light">ESTATES</span>
                </a>

                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
                    <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
                    <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
                    <a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a>
                    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                </div>

                <a href="#contact" className="nav-cta glass-button">
                    Get Started
                </a>

                <button
                    className={`hamburger ${menuOpen ? 'active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            {/* Mobile drawer */}
            <div className={`mobile-drawer ${menuOpen ? 'active' : ''}`}>
                <div className="mobile-drawer-inner">
                    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
                    <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
                    <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
                    <a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a>
                    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                    <a href="#contact" className="glass-button-solid" onClick={() => setMenuOpen(false)}>
                        Get Started
                    </a>
                </div>
            </div>
        </nav>
    );
}
