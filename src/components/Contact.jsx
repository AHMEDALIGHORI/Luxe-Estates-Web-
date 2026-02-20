import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lottie from 'lottie-react';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

// Inline Lottie animation data - a simple house/building animation
const houseAnimation = {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 120,
    w: 400,
    h: 400,
    nm: "House",
    ddd: 0,
    assets: [],
    layers: [
        {
            ddd: 0,
            ind: 1,
            ty: 4,
            nm: "House",
            sr: 1,
            ks: {
                o: { a: 0, k: 100 },
                r: { a: 0, k: 0 },
                p: { a: 0, k: [200, 200, 0] },
                a: { a: 0, k: [0, 0, 0] },
                s: {
                    a: 1,
                    k: [
                        { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 0, s: [80, 80, 100] },
                        { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 60, s: [100, 100, 100] },
                        { t: 120, s: [80, 80, 100] },
                    ],
                },
            },
            ao: 0,
            shapes: [
                {
                    ty: "gr",
                    it: [
                        {
                            ty: "rc",
                            d: 1,
                            s: { a: 0, k: [120, 100] },
                            p: { a: 0, k: [0, 20] },
                            r: { a: 0, k: 4 },
                        },
                        {
                            ty: "st",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 1] },
                            o: { a: 0, k: 100 },
                            w: { a: 0, k: 2 },
                        },
                        {
                            ty: "fl",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 0.1] },
                            o: { a: 0, k: 100 },
                        },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
                    ],
                },
                {
                    ty: "gr",
                    it: [
                        {
                            ty: "sh",
                            d: 1,
                            ks: {
                                a: 0,
                                k: {
                                    c: true,
                                    v: [[-80, -30], [0, -80], [80, -30]],
                                    i: [[0, 0], [0, 0], [0, 0]],
                                    o: [[0, 0], [0, 0], [0, 0]],
                                },
                            },
                        },
                        {
                            ty: "st",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 1] },
                            o: { a: 0, k: 100 },
                            w: { a: 0, k: 2 },
                        },
                        {
                            ty: "fl",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 0.08] },
                            o: { a: 0, k: 100 },
                        },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
                    ],
                },
                {
                    ty: "gr",
                    it: [
                        {
                            ty: "rc",
                            d: 1,
                            s: { a: 0, k: [30, 45] },
                            p: { a: 0, k: [0, 47] },
                            r: { a: 0, k: 3 },
                        },
                        {
                            ty: "st",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 1] },
                            o: { a: 0, k: 100 },
                            w: { a: 0, k: 2 },
                        },
                        {
                            ty: "fl",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 0.15] },
                            o: { a: 0, k: 100 },
                        },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
                    ],
                },
                {
                    ty: "gr",
                    it: [
                        {
                            ty: "rc",
                            d: 1,
                            s: { a: 0, k: [20, 20] },
                            p: { a: 0, k: [-35, 5] },
                            r: { a: 0, k: 2 },
                        },
                        {
                            ty: "st",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 1] },
                            o: { a: 0, k: 100 },
                            w: { a: 0, k: 1.5 },
                        },
                        {
                            ty: "fl",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 0.05] },
                            o: { a: 0, k: 100 },
                        },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
                    ],
                },
                {
                    ty: "gr",
                    it: [
                        {
                            ty: "rc",
                            d: 1,
                            s: { a: 0, k: [20, 20] },
                            p: { a: 0, k: [35, 5] },
                            r: { a: 0, k: 2 },
                        },
                        {
                            ty: "st",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 1] },
                            o: { a: 0, k: 100 },
                            w: { a: 0, k: 1.5 },
                        },
                        {
                            ty: "fl",
                            c: { a: 0, k: [0.784, 0.663, 0.494, 0.05] },
                            o: { a: 0, k: 100 },
                        },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
                    ],
                },
            ],
            ip: 0,
            op: 120,
            st: 0,
        },
    ],
};

export default function Contact() {
    const sectionRef = useRef(null);
    const formRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header
            gsap.fromTo(
                '.contact-header',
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

            // Form fields stagger
            const fields = formRef.current.querySelectorAll('.form-group');
            gsap.fromTo(
                fields,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: formRef.current,
                        start: 'top 85%',
                    },
                }
            );

            // Lottie container
            gsap.fromTo(
                '.contact-lottie',
                { scale: 0.8, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Would integrate with backend
        gsap.fromTo(
            '.form-success',
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );
    };

    return (
        <section id="contact" ref={sectionRef} className="contact-section">
            <div className="container">
                <div className="contact-header" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '64px' }}>
                    <span className="section-label" style={{ justifyContent: 'center' }}>Get In Touch</span>
                    <h2 className="section-title">Let's Build Your<br />Dream Home</h2>
                    <p className="section-subtitle">
                        Start your journey to extraordinary living. Our team is ready to
                        bring your vision to life.
                    </p>
                </div>

                <div className="contact-grid">
                    <div className="contact-lottie">
                        <Lottie
                            animationData={houseAnimation}
                            loop
                            style={{ width: '100%', maxWidth: 360 }}
                        />
                        <div className="contact-info-list">
                            <div className="contact-info-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <span>123 Luxury Lane, Beverly Hills, CA 90210</span>
                            </div>
                            <div className="contact-info-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <span>+1 (310) 555-0192</span>
                            </div>
                            <div className="contact-info-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <span>info@luxeestates.com</span>
                            </div>
                        </div>
                    </div>

                    <form ref={formRef} className="contact-form glass-card" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your dream home..."
                                rows="4"
                                required
                            />
                        </div>
                        <button type="submit" className="glass-button-solid" style={{ width: '100%' }}>
                            Send Message
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="22" y1="2" x2="11" y2="13" />
                                <polygon points="22,2 15,22 11,13 2,9" />
                            </svg>
                        </button>
                        <div className="form-success" style={{ opacity: 0 }}>
                            ✓ Message sent successfully! We'll be in touch soon.
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
