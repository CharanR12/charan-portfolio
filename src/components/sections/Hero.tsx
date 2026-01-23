"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { DESIGNER_TEXT } from "@/lib/constants";
import SocialDock from "@/components/ui/SocialDock";
import Image from "next/image";

const Hero = () => {
    const containerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const strokeTextRef = useRef<HTMLHeadingElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const dockRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLHeadingElement>(null);
    const descriptionRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const text = textRef.current;
        const strokeText = strokeTextRef.current;
        const image = imageRef.current;
        const dock = dockRef.current;
        const subtitle = subtitleRef.current;
        const description = descriptionRef.current;

        if (!text || !strokeText || !image || !dock || !subtitle || !description) return;

        const tl = gsap.timeline();

        // Initial states
        gsap.set([text, strokeText], { opacity: 0, scale: 0.9, filter: "blur(20px)" });
        gsap.set(image, { opacity: 0, y: 100 });
        gsap.set(dock, { opacity: 0, y: 50 });
        gsap.set(subtitle, { opacity: 0, x: 20 });
        gsap.set(description, { opacity: 0, x: -20 });

        // Sequence
        tl.to([text, strokeText], {
            opacity: 0.5,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.5,
            ease: "power2.out",
        })
            .to(image, {
                opacity: 1,
                y: 0,
                duration: 1.5,
                ease: "power3.out",
            }, "-=0.5") // Overlap slightly with text
            .to(dock, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "back.out(1.7)",
            }, "-=1") // Overlap with image
            .to(subtitle, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power2.out",
            }, "-=0.8")
            .to(description, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power2.out",
            }, "-=0.8");

        // Subtle floating animation for text (starts after entrance)
        gsap.to([text, strokeText], {
            y: -10,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.5,
        });
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full min-h-[100dvh] bg-black overflow-hidden 
                 flex items-center justify-center"
        >
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none z-10" />

            {/* Noise texture overlay */}
            <div
                className="absolute inset-0 opacity-[0.015] pointer-events-none z-10"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Background Text (Filled) */}
            <h1
                ref={textRef}
                className="absolute top-[5%] select-none pointer-events-none z-20
                   text-[35vw] leading-none
                   text-white
                   whitespace-nowrap opacity-0"
                style={{
                    fontFamily: "var(--font-instrument-serif), serif",
                }}
                aria-hidden="true"
            >
                Charan
            </h1>

            {/* Portfolio Image - Full Height - Perfectly Centered */}
            <div ref={imageRef} className="absolute inset-0 z-30 opacity-0 flex items-end justify-center pointer-events-none">
                <div className="relative h-[100dvh] w-auto flex items-end justify-center">
                    <Image
                        src="/Color.png"
                        alt="Designer Portfolio"
                        width={1920}
                        height={1080}
                        className="h-full w-auto object-contain object-bottom"
                        priority
                    />
                </div>
            </div>

            {/* Foreground Text (Stroke) */}
            <h1
                ref={strokeTextRef}
                className="absolute top-[5%] select-none pointer-events-none z-40
                   text-[35vw] leading-none
                   text-transparent
                   whitespace-nowrap opacity-0"
                style={{
                    fontFamily: "var(--font-instrument-serif), serif",
                    WebkitTextStroke: "1px rgba(255, 255, 255, 0.8)",
                }}
                aria-hidden="true"
            >
                Charan
            </h1>

            {/* Subtitle - Mobile: Centered Below Title, Desktop: Absolute Right */}
            <h2
                ref={subtitleRef}
                className="absolute 
                    top-[24%] right-[-4%] text-right
                    md:top-[65%] md:right-[5%] md:left-auto md:bottom-auto md:translate-x-0 md:text-right md:w-auto
                    z-40 text-sm md:text-lg leading-relaxed
                    text-white/70 opacity-0"

            >
                UI/UX Designer
            </h2>

            {/* Description - Mobile: Centered Below Subtitle, Desktop: Absolute Left */}
            <p
                ref={descriptionRef}
                className="absolute 
                    bottom-[20%] left-1/2 -translate-x-1/2 text-center
                    max-w-[90%] w-full
                    md:top-[65%] md:left-[5%] md:bottom-auto md:translate-x-0 md:text-left md:max-w-[320px] md:w-auto
                    z-40 text-sm md:text-lg leading-relaxed
                    text-white/70 opacity-0 px-4 md:px-0"
            >
                Designing scalable digital experiences for real-world enterprise applications.
            </p>

            {/* Left Side Light Source - Warm White */}
            <div
                className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2
                   w-[1200px] h-[1200px] rounded-full 
                   blur-[100px] pointer-events-none z-40 opacity-90 mix-blend-screen"
                style={{
                    background: "radial-gradient(circle, rgba(255,245,230,0.2) 0%, rgba(255,220,180,0.1) 30%, transparent 65%)"
                }}
            />

            {/* Optional center ambient glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   w-[600px] h-[600px] rounded-full 
                   bg-gradient-radial from-indigo-500/5 to-transparent 
                   blur-3xl pointer-events-none z-0"
            />

            {/* Bottom Glassy Blur */}
            <div className="absolute bottom-0 left-0 right-0 h-32 
                bg-gradient-to-t from-black/80 to-transparent 
                backdrop-blur-[2px] z-40 pointer-events-none"
            />

            {/* Social Dock - Centered */}
            <div ref={dockRef} className="absolute bottom-6 left-0 right-0 flex justify-center z-50 opacity-0">
                <SocialDock />
            </div>
        </section>
    );
};

export default Hero;
