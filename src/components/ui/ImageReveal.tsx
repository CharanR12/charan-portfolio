"use client";

import { useRef, useState, MouseEvent } from "react";
import Image from "next/image";

interface ImageRevealProps {
    bwImage: string;
    colorImage: string;
    alt?: string;
}

const ImageReveal = ({ bwImage, colorImage, alt = "Portfolio Image" }: ImageRevealProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setMousePosition({ x, y });
    };

    const handleMouseEnter = () => {
        setIsHovering(true);
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full overflow-hidden cursor-none"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Black and white base image */}
            <div className="relative w-full h-full">
                <Image
                    src={bwImage}
                    alt={alt}
                    fill
                    className="object-cover select-none"
                    priority
                    draggable={false}
                />
            </div>

            {/* Color reveal on hover */}
            {isHovering && (
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        clipPath: `circle(150px at ${mousePosition.x}px ${mousePosition.y}px)`,
                        transition: "clip-path 0.1s ease-out",
                    }}
                >
                    <Image
                        src={colorImage}
                        alt={alt}
                        fill
                        className="object-cover select-none"
                        priority
                        draggable={false}
                    />
                </div>
            )}

            {/* Custom cursor circle */}
            {isHovering && (
                <div
                    className="absolute w-[300px] h-[300px] rounded-full border-2 border-white/30 pointer-events-none"
                    style={{
                        left: mousePosition.x,
                        top: mousePosition.y,
                        transform: "translate(-50%, -50%)",
                        transition: "left 0.1s ease-out, top 0.1s ease-out",
                    }}
                />
            )}
        </div>
    );
};

export default ImageReveal;
