"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export const useGSAP = () => {
    const contextRef = useRef<gsap.Context | null>(null);

    useEffect(() => {
        return () => {
            contextRef.current?.revert();
        };
    }, []);

    const createContext = (scope: Element | string) => {
        contextRef.current = gsap.context(() => { }, scope);
        return contextRef.current;
    };

    return { gsap, createContext };
};

export const fadeInUp = (
    element: Element | Element[],
    delay: number = 0,
    duration: number = 1
) => {
    return gsap.fromTo(
        element,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power3.out",
        }
    );
};

export const scaleIn = (
    element: Element | Element[],
    delay: number = 0,
    duration: number = 1
) => {
    return gsap.fromTo(
        element,
        { opacity: 0, scale: 0.8 },
        {
            opacity: 1,
            scale: 1,
            duration,
            delay,
            ease: "back.out(1.7)",
        }
    );
};

export const slideUp = (
    element: Element | Element[],
    delay: number = 0,
    duration: number = 0.8
) => {
    return gsap.fromTo(
        element,
        { opacity: 0, y: 100 },
        {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power4.out",
        }
    );
};

export const textReveal = (
    element: Element | Element[],
    delay: number = 0,
    duration: number = 1.2
) => {
    return gsap.fromTo(
        element,
        {
            opacity: 0,
            scale: 0.9,
            filter: "blur(10px)"
        },
        {
            opacity: 0.06,
            scale: 1,
            filter: "blur(0px)",
            duration,
            delay,
            ease: "power2.out",
        }
    );
};

export const staggerChildren = (
    parent: Element,
    childSelector: string,
    stagger: number = 0.1,
    delay: number = 0
) => {
    const children = parent.querySelectorAll(childSelector);
    return gsap.fromTo(
        children,
        { opacity: 0, y: 30, scale: 0.9 },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger,
            delay,
            ease: "back.out(1.4)",
        }
    );
};
