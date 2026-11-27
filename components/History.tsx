import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { CV_CONFIG } from '../constants';
import { BentoCard } from './UI';

export const ExperienceSection: React.FC = () => {
    const { experience } = CV_CONFIG;

    return (
        <BentoCard title="Experience" icon={Briefcase}>
            <div className="space-y-2 print:space-y-1.5">
                {experience.map((e, i) => (
                    <div
                        key={e.company}
                        className={i > 0 ? 'pt-2 print:pt-1.5 border-t border-white/10 space-y-0.5' : 'space-y-0.5'}
                    >
                        <div className="flex items-baseline justify-between gap-2">
                            <div className="flex items-baseline gap-2 min-w-0">
                                <span className="font-bold text-white text-xs sm:text-sm print:text-xs tracking-tight">
                                    {e.company}
                                </span>
                                <span className="text-[11px] font-mono font-medium text-pink-400">
                                    {e.role}
                                </span>
                            </div>
                            <span className="text-[10.5px] font-mono text-white/55 tabular-nums whitespace-nowrap">
                                {e.period}
                            </span>
                        </div>
                        <p className="text-[11.5px] print:text-[10.5px] text-white/80 leading-snug">
                            {e.desc}
                        </p>
                    </div>
                ))}
            </div>
        </BentoCard>
    );
};

export const CredentialsSection: React.FC = () => {
    const { education, community } = CV_CONFIG;

    return (
        <BentoCard title="Education" icon={GraduationCap}>
            <div className="space-y-2.5 print:space-y-2">
                <div className="space-y-0.5">
                    <div className="font-bold text-white text-xs print:text-[11.5px] leading-snug">
                        {education.degree}
                    </div>
                    <div className="text-[11px] font-mono text-emerald-400">
                        {education.focus}
                    </div>
                </div>

                <div className="pt-2 print:pt-1.5 border-t border-white/10 space-y-1">
                    <div className="text-[10.5px] font-mono font-semibold text-pink-400">
                        Community
                    </div>
                    <div className="space-y-0.5">
                        {community.map((c) => (
                            <div key={c.label} className="flex items-baseline justify-between gap-2 text-[11px] leading-snug">
                                <span className="font-medium text-white">{c.role}</span>
                                <span className="font-mono text-white/65">{c.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </BentoCard>
    );
};

export const History: React.FC = () => (
    <>
        <ExperienceSection />
        <CredentialsSection />
    </>
);