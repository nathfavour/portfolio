import React from 'react';
import { LucideIcon } from 'lucide-react';

interface BentoCardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    icon?: LucideIcon;
    headerAction?: React.ReactNode;
    accent?: string;
}

/**
 * OpenBricks 4.0 Surface Card
 * Compact deep ash background (#161412) with crisp hairline outlines.
 */
export const BentoCard: React.FC<BentoCardProps> = ({ 
    children, 
    className = "", 
    title, 
    icon: Icon, 
    headerAction,
}) => (
    <div className={`
        relative h-full rounded-[18px] p-4 sm:p-5 print:p-3.5 flex flex-col overflow-hidden group
        bg-[#161412]
        border border-white/10 hover:border-white/25
        transition-colors duration-200
        shadow-lg print:shadow-none break-inside-avoid
        ${className}
    `}>
        {(title || Icon) && (
            <div className="flex items-center justify-between mb-3 print:mb-2 z-10 relative">
                <div className="flex items-center gap-2 text-white font-bold text-xs sm:text-sm tracking-tight">
                    {Icon && (
                        <div className="w-6 h-6 rounded-lg bg-black border border-white/10 flex items-center justify-center text-white shrink-0">
                            <Icon className="w-3.5 h-3.5 text-pink-400" />
                        </div>
                    )}
                    <span>{title}</span>
                </div>
                {headerAction}
            </div>
        )}
        <div className="z-10 relative">{children}</div>
    </div>
);

export const Tag: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
    children, 
    className = "" 
}) => (
    <span className={`
        inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-medium rounded-md
        bg-black/60 text-white/90
        border border-white/10
        ${className}
    `}>
        {children}
    </span>
);

interface IconButton3DProps {
    icon: LucideIcon;
    href?: string;
    text: string;
    onClick?: () => void;
    className?: string;
}

export const IconButton3D: React.FC<IconButton3DProps> = ({ icon: Icon, href, text, onClick, className = "" }) => {
    const Component = href ? 'a' : 'button';
    return (
        <Component 
            href={href}
            onClick={onClick}
            target={href ? "_blank" : undefined}
            rel={href ? "noopener noreferrer" : undefined}
            className={`
                group relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg
                bg-black/70 hover:bg-black
                border border-white/15 hover:border-pink-500/40
                text-white/90 hover:text-white text-[11px] font-mono font-medium
                transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0
                ${className}
            `}
        >
            <Icon className="w-3.5 h-3.5 text-pink-400 shrink-0" />
            <span>{text}</span>
        </Component>
    );
};

export const StatBlock: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="flex flex-col justify-center items-center p-2.5 rounded-xl bg-black border border-white/10">
        <span className="text-lg font-extrabold text-white tracking-tight tabular-nums">{value}</span>
        <span className="text-[10px] text-white/70 uppercase tracking-wider font-mono font-semibold mt-0.5">{label}</span>
    </div>
);