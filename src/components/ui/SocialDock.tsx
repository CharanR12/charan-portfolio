"use client";

import React from "react";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/constants";
import { Dock, DockIcon } from "@/components/ui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import SocialIcon from "./SocialIcon";
import { cn } from "@/lib/utils";

const SocialDock = () => {
    return (
        <div className="relative">
            <TooltipProvider>
                <Dock direction="middle" iconDistance={160} iconSize={50} iconMagnification={70}>
                    {SOCIAL_LINKS.map((link) => (
                        <DockIcon key={link.name}>
                            <Tooltip delayDuration={0}>
                                <TooltipTrigger asChild>
                                    <Link
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={link.name}
                                        className={cn(
                                            buttonVariants({ variant: "ghost", size: "icon" }),
                                            "size-12 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-sm ring-1 ring-white/10"
                                        )}
                                    >
                                        <SocialIcon name={link.icon} className="size-5 text-white" />
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent
                                    sideOffset={12}
                                    className="bg-transparent text-white font-medium border-none shadow-none text-base"
                                >
                                    <p>{link.name}</p>
                                </TooltipContent>
                            </Tooltip>
                        </DockIcon>
                    ))}
                    {/* Additional helper action if needed */}
                </Dock>
            </TooltipProvider>
        </div>
    );
};

export default SocialDock;
