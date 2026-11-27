import React from 'react';
import { Terminal } from 'lucide-react';
import { CV_CONFIG } from '../constants';
import { BentoCard } from './UI';

export const TechStack: React.FC = () => {
    const { languages, core, environment } = CV_CONFIG.technicalArsenal;

    const groups = [
        { label: 'Languages', items: languages, highlight: true },
        { label: 'Core', items: core, highlight: false },
        { label: 'Runtime', items: environment, highlight: false },
    ];

    return (
        <BentoCard title="Stack" icon={Terminal}>
            <div className="space-y-2.5 print:space-y-2">
                {groups.map((group, idx) => (
                    <div
                        key={group.label}
                        className={idx > 0 ? 'pt-2 print:pt-1.5 border-t border-white/10 space-y-0.5' : 'space-y-0.5'}
                    >
                        <h4 className="text-[10.5px] font-mono font-semibold text-pink-400 tracking-tight">
                            {group.label}
                        </h4>
                        <p className={`text-xs print:text-[11px] leading-snug ${group.highlight ? 'font-mono font-semibold text-white' : 'text-white/85'}`}>
                            {group.items.join(' · ')}
                        </p>
                    </div>
                ))}
            </div>
        </BentoCard>
    );
};