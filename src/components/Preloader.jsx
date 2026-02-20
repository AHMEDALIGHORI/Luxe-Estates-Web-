import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './Preloader.css';

export default function Preloader({ onComplete }) {
    const preloaderRef = useRef(null);
    const textRef = useRef(null);
    const progressRef = useRef(null);
    const counterRef = useRef(null);
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Counter animation
        const obj = { val: 0 };
        gsap.to(obj, {
            val: 100,
            duration: 2.2,
            ease: 'power2.inOut',
            onUpdate: () => setCount(Math.round(obj.val)),
        });

        // Progress bar
        gsap.to(progressRef.current, {
            width: '100%',
            duration: 2.2,
            ease: 'power2.inOut',
        });

        // Text reveal
        gsap.fromTo(
            textRef.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
        );

        // Exit animation
        const tl = gsap.timeline({ delay: 2.5 });
        tl.to(textRef.current, {
            y: -30,
            opacity: 0,
            duration: 0.4,
        })
            .to(preloaderRef.current, {
                yPercent: -100,
                duration: 0.8,
                ease: 'power4.inOut',
                onComplete: () => onComplete && onComplete(),
            });
    }, []);

    return (
        <div ref={preloaderRef} className="preloader">
            <div className="preloader-content">
                <div ref={textRef} className="preloader-text">
                    <span className="preloader-logo">LUXE</span>
                    <span className="preloader-logo-accent">ESTATES</span>
                </div>
                <div className="preloader-bar">
                    <div ref={progressRef} className="preloader-progress" />
                </div>
                <div ref={counterRef} className="preloader-counter">
                    {count}%
                </div>
            </div>
        </div>
    );
}
