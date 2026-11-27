import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CV_CONFIG } from '../constants';

export const ProjectGrid: React.FC = () => {
    const { projects } = CV_CONFIG;

    return (
        <section className="space-y-2.5 print:space-y-2">
            <div className="border-b border-white/10 pb-1.5">
                <h4 className="text-xs font-mono font-bold text-white tracking-tight">
                    Projects
                </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2.5">
                {projects.map((p, i) => (
                    <div
                        key={p.title}
                        className={`
                            p-3.5 sm:p-4 print:p-3 bg-[#161412] rounded-2xl
                            flex flex-col justify-between gap-2
                            transition-colors duration-150 group break-inside-avoid
                            ${i === 0
                                ? 'border border-pink-500/30 hover:border-pink-500/50'
                                : 'border border-white/10 hover:border-white/25'}
                        `}
                    >
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="w-6 h-6 rounded-lg bg-black border border-white/10 flex items-center justify-center shrink-0">
                                        <p.icon className="w-3.5 h-3.5 text-pink-400" />
                                    </div>
                                    <div className="flex items-baseline gap-1.5 min-w-0 truncate">
                                        <h5 className="text-white font-bold text-xs sm:text-sm print:text-xs tracking-tight group-hover:text-pink-400 transition-colors truncate">
                                            {p.title}
                                        </h5>
                                        {p.role && (
                                            <span className="text-[11px] font-mono text-white/55 truncate">
                                                · {p.role}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {p.link && (
                                    <a
                                        href={p.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${p.title} on GitHub`}
                                        className="text-white/60 hover:text-pink-400 transition-colors shrink-0"
                                    >
                                        <ArrowUpRight className="w-3.5 h-3.5 text-pink-400" />
                                    </a>
                                )}
                            </div>

                            <p className="text-xs print:text-[11px] text-white/80 leading-snug">
                                {p.desc}
                            </p>
                        </div>

                        <div className="text-[10.5px] font-mono text-white/55 pt-1.5 border-t border-white/10 truncate">
                            {p.tags.join(' · ')}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};