import React from 'react';
import { Header } from './components/Header';
import { TechStack } from './components/TechStack';
import { ProjectGrid } from './components/ProjectGrid';
import { ExperienceSection, CredentialsSection } from './components/History';

const App: React.FC = () => {
    return (
        <div className="min-h-screen print:min-h-0 bg-black text-[#F5F2ED] font-sans antialiased selection:bg-pink-500/30">
            {/* OpenBricks 4.0 Ambient Backglow (hidden in print) */}
            <div className="print:hidden fixed top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[1200px] h-[350px] bg-pink-500/[0.04] rounded-full blur-[140px] pointer-events-none -z-10"></div>
            <div className="print:hidden fixed top-1/3 right-[-10%] w-[40vw] h-[40vw] bg-indigo-500/[0.03] rounded-full blur-[160px] pointer-events-none -z-10"></div>

            <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 print:p-0 space-y-5 print:space-y-3.5">
                {/* 1. Header */}
                <Header />

                {/* 2. Full-Width Flow: Projects -> Experience -> Stack & Education */}
                <main className="space-y-5 print:space-y-3.5">
                    <ProjectGrid />

                    <ExperienceSection />

                    <div className="grid grid-cols-1 md:grid-cols-12 print:grid-cols-12 gap-4 print:gap-3 items-stretch">
                        <div className="md:col-span-7 print:col-span-7">
                            <TechStack />
                        </div>
                        <div className="md:col-span-5 print:col-span-5">
                            <CredentialsSection />
                        </div>
                    </div>
                </main>

                {/* Minimal Footer */}
                <footer className="pt-2.5 print:pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/45">
                    <span>© {new Date().getFullYear()} nathfavour</span>
                    <span>nathfavour02@gmail.com</span>
                </footer>
            </div>
        </div>
    );
};

export default App;