import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import React from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
    noAnimate?: boolean;
}

export function GlassCard({ children, className, hoverEffect = true, noAnimate = false, ...props }: GlassCardProps) {
    const Component = motion.div;

    const animationProps = noAnimate ? {} : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.5, ease: "easeOut" as const }
    };

    return (
        <Component
            {...animationProps}
            className={cn(
                "glass-card rounded-2xl p-6 relative overflow-hidden group",
                hoverEffect && "glass-card-hover cursor-default",
                className
            )}
            {...props}
        >
            {/* Subtle shine effect on hover - much more refined */}
            {hoverEffect && (
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            )}

            {children}
        </Component>
    );
}
