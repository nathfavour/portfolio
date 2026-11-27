import { 
    Mail, 
    Github, 
    Globe, 
    Zap, 
    Cpu, 
    Layers, 
    Linkedin,
    Twitter,
    Terminal,
    Network,
    Package,
} from 'lucide-react';
import { CvConfig } from './types';

export const CV_CONFIG: CvConfig = {
    name: "nathfavour",
    role: "Systems & Autonomous Agents Engineer",
    tagline: "Local-first platforms, cryptographic rails & low-level tooling.",
    githubUsername: "nathfavour",
    openToWork: true,
    
    contact: [
        { 
            icon: Mail, 
            value: "nathfavour02@gmail.com", 
            link: "mailto:nathfavour02@gmail.com", 
            label: "Email" 
        },
        { 
            icon: Github, 
            value: "github.com/nathfavour", 
            link: "https://github.com/nathfavour", 
            label: "GitHub" 
        },
        { 
            icon: Linkedin, 
            value: "linkedin.com/in/nathfavour", 
            link: "https://www.linkedin.com/in/nathfavour", 
            label: "LinkedIn" 
        },
        { 
            icon: Twitter, 
            value: "x.com/nathfavour_", 
            link: "https://x.com/nathfavour_", 
            label: "X" 
        },
        { 
            icon: Globe, 
            value: "nathfavour.vercel.app", 
            link: "https://nathfavour.vercel.app", 
            label: "Portfolio" 
        },
    ],

    technicalArsenal: {
        languages: ["Zig", "Rust", "TypeScript", "Python", "WebAssembly"],
        core: ["RISC-V", "Post-Quantum Cryptography", "Autonomous Agents", "Local-First Systems"],
        environment: ["Freestanding Wasm", "TEE / Enclaves", "Solana", "Linux Internals", "Docker", "Git"],
    },

    flagship: {
        title: "Kylrix",
        subtitle: "Flagship Workspace & AI Runtime",
        description: "Local-first workspace with private notes, ZK passkey vaults, MCP agents & web3/onchain integration.",
        stack: "RxDB • Passkeys • MCP Agents • Crypto Rails",
        icon: Layers,
        modules: []
    },

    projects: [
        {
            title: "Kylrix",
            role: "Flagship",
            desc: "Local-first workspace with private notes, ZK passkey vaults, MCP agents & web3/onchain integration.",
            tags: ["RxDB", "Passkeys", "MCP Agents", "Crypto Rails"],
            icon: Layers,
            accentClass: "from-pink-500/20 to-pink-900/10 border-pink-500/30 text-pink-300",
            link: "https://github.com/nathfavour/kylrix"
        },
        {
            title: "Zup",
            role: "Nostr Client",
            desc: "Client-only Nostr app with RxDB storage, MEK passkeys & relay indexing.",
            tags: ["Nostr", "RxDB", "Passkeys"],
            icon: Network,
            accentClass: "from-amber-500/20 to-amber-900/10 border-amber-500/30 text-amber-300",
            link: "https://github.com/nathfavour/zup"
        },
        {
            title: "settlerengine",
            role: "Agent Payments",
            desc: "EIP-712 & x402 settlement gateway for autonomous agent transactions.",
            tags: ["x402", "EIP-712", "Crypto Rails"],
            icon: Zap,
            accentClass: "from-yellow-500/20 to-yellow-900/10 border-yellow-500/30 text-yellow-300",
            link: "https://github.com/nathfavour/settlerengine"
        },
        {
            title: "anyisland",
            role: "Package Manager",
            desc: "Decentralized distribution & lifecycle manager for agent software.",
            tags: ["Agents", "Decentralized", "Tooling"],
            icon: Package,
            accentClass: "from-purple-500/20 to-purple-900/10 border-purple-500/30 text-purple-300",
            link: "https://github.com/nathfavour/anyisland"
        },
        {
            title: "vibeauracle",
            role: "Coding Oracle",
            desc: "Go AI gateway & autonomous agentic loop for evolving codebases.",
            tags: ["Go", "AI Gateway", "Agentic Loop"],
            icon: Terminal,
            accentClass: "from-cyan-500/20 to-cyan-900/10 border-cyan-500/30 text-cyan-300",
            link: "https://github.com/nathfavour/vibeauracle"
        },
        {
            title: "threader",
            role: "Distribution",
            desc: "Automated AI content synthesis & publishing across Nostr and Threads.",
            tags: ["Nostr", "Threads", "Multimodal AI"],
            icon: Cpu,
            accentClass: "from-emerald-500/20 to-emerald-900/10 border-emerald-500/30 text-emerald-300",
            link: "https://github.com/nathfavour/threader"
        }
    ],

    projectTiers: [
        {
            name: "Flagship",
            description: "",
            projects: [
                {
                    title: "Kylrix",
                    role: "Flagship",
                    desc: "Local-first workspace with private notes, ZK passkey vaults, MCP agents & web3/onchain integration.",
                    tags: ["RxDB", "Passkeys", "MCP Agents", "Crypto Rails"],
                    icon: Layers,
                    accentClass: "from-pink-500/20 to-pink-900/10 border-pink-500/30 text-pink-300",
                    link: "https://github.com/nathfavour/kylrix"
                }
            ]
        },
        {
            name: "Systems & Protocols",
            description: "",
            projects: [
                {
                    title: "Zup",
                    role: "Nostr Client",
                    desc: "Client-only Nostr app with RxDB storage, MEK passkeys & relay indexing.",
                    tags: ["Nostr", "RxDB", "Passkeys"],
                    icon: Network,
                    accentClass: "from-amber-500/20 to-amber-900/10 border-amber-500/30 text-amber-300",
                    link: "https://github.com/nathfavour/zup"
                },
                {
                    title: "settlerengine",
                    role: "Agent Payments",
                    desc: "EIP-712 & x402 settlement gateway for autonomous agent transactions.",
                    tags: ["x402", "EIP-712", "Crypto Rails"],
                    icon: Zap,
                    accentClass: "from-yellow-500/20 to-yellow-900/10 border-yellow-500/30 text-yellow-300",
                    link: "https://github.com/nathfavour/settlerengine"
                },
                {
                    title: "anyisland",
                    role: "Package Manager",
                    desc: "Decentralized distribution & lifecycle manager for agent software.",
                    tags: ["Agents", "Decentralized", "Tooling"],
                    icon: Package,
                    accentClass: "from-purple-500/20 to-purple-900/10 border-purple-500/30 text-purple-300",
                    link: "https://github.com/nathfavour/anyisland"
                },
                {
                    title: "vibeauracle",
                    role: "Coding Oracle",
                    desc: "Go AI gateway & autonomous agentic loop for evolving codebases.",
                    tags: ["Go", "AI Gateway", "Agentic Loop"],
                    icon: Terminal,
                    accentClass: "from-cyan-500/20 to-cyan-900/10 border-cyan-500/30 text-cyan-300",
                    link: "https://github.com/nathfavour/vibeauracle"
                },
                {
                    title: "threader",
                    role: "Distribution",
                    desc: "Automated AI content synthesis & publishing across Nostr and Threads.",
                    tags: ["Nostr", "Threads", "Multimodal AI"],
                    icon: Cpu,
                    accentClass: "from-emerald-500/20 to-emerald-900/10 border-emerald-500/30 text-emerald-300",
                    link: "https://github.com/nathfavour/threader"
                }
            ]
        }
    ],

    experience: [
        {
            company: "Kylrix",
            role: "CTO",
            period: "2026 – Present",
            desc: "Local-first workspace, passkey auth & autonomous agent orchestration."
        },
        {
            company: "Deepersensor R&D",
            role: "CTO",
            period: "2022 – 2025",
            desc: "Embedded neural architectures & autonomous systems R&D."
        },
        {
            company: "BainaryGlobe",
            role: "CTO",
            period: "2020 – 2022",
            desc: "Distributed architectures & core engineering across ventures."
        }
    ],

    education: {
        degree: "B.Sc. Mathematics & Computer Science",
        focus: "Distributed Systems & Applied Math"
    },

    community: [
        { role: "Founder", label: "NOUNLogic" },
        { role: "Campus Lead", label: "Cowrywise" },
        { role: "Ambassador", label: "Cleva" }
    ]
};