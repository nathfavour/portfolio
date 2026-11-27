import React from 'react';
import { CV_CONFIG } from '../constants';

export const Header: React.FC = () => {
    const { name, role, tagline, githubUsername, profileImage, contact } = CV_CONFIG;
    
    const inferredUsername = githubUsername || 'nathfavour';
    const [avatarUrl, setAvatarUrl] = React.useState<string>(
        profileImage || `https://github.com/${inferredUsername}.png`
    );
    const [imgError, setImgError] = React.useState<boolean>(false);

    React.useEffect(() => {
        if (!profileImage && inferredUsername) {
            fetch(`https://api.github.com/users/${inferredUsername}`)
                .then(res => res.json())
                .then(data => {
                    if (data && data.avatar_url) {
                        setAvatarUrl(data.avatar_url);
                    }
                })
                .catch(() => {});
        }
    }, [inferredUsername, profileImage]);

    return (
        <header className="p-4 sm:p-5 print:p-3.5 rounded-[20px] bg-[#161412] border border-white/10 shadow-xl print:shadow-none break-inside-avoid">
            <div className="flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-4">
                {/* Left: Avatar + Identity */}
                <div className="flex items-center gap-4 min-w-0">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 print:w-16 print:h-16 rounded-2xl overflow-hidden bg-black border border-white/15 flex items-center justify-center shrink-0">
                        {avatarUrl && !imgError ? (
                            <img 
                                src={avatarUrl} 
                                alt={name} 
                                referrerPolicy="no-referrer"
                                onError={() => setImgError(true)}
                                className="w-full h-full object-cover" 
                            />
                        ) : (
                            <span className="font-mono font-bold text-lg text-pink-400">NF</span>
                        )}
                    </div>

                    <div className="min-w-0 space-y-1">
                        <h1 className="text-2xl sm:text-3xl print:text-2xl font-extrabold text-white tracking-tight leading-none">
                            {name}
                        </h1>
                        <p className="text-xs sm:text-sm print:text-xs font-mono font-semibold text-pink-400">
                            {role}
                        </p>
                        <p className="text-xs print:text-[11px] text-white/75 leading-snug">
                            {tagline}
                        </p>
                    </div>
                </div>

                {/* Right: Compact Social Icons */}
                <div className="flex items-center gap-2 shrink-0">
                    {contact.map((item) => (
                        <a
                            key={item.label}
                            href={item.link}
                            target={item.link.startsWith('mailto:') ? undefined : '_blank'}
                            rel={item.link.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                            title={`${item.label}: ${item.value}`}
                            aria-label={item.label}
                            className="w-9 h-9 print:w-8 print:h-8 rounded-xl bg-black border border-white/15 hover:border-pink-500/50 text-white/85 hover:text-pink-400 flex items-center justify-center transition-colors"
                        >
                            <item.icon className="w-4 h-4 print:w-3.5 print:h-3.5" />
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
};
