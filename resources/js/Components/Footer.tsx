import { SocialLink } from '@/types';
import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';

interface FooterProps {
    name: string;
    socials: SocialLink[];
}

const socialIcons: Record<SocialLink['icon'], JSX.Element> = {
    mail: <FaEnvelope className="h-4 w-4" aria-hidden="true" />,
    github: <FaGithub className="h-4 w-4" aria-hidden="true" />,
    linkedin: <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />,
};

export default function Footer({ name, socials }: FooterProps) {
    return (
        <footer className="glass-surface border-t border-white/5 bg-[#05131E]/55 py-16">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between px-5 text-center sm:flex-row sm:px-6 lg:px-8">
                <div className="text-left">
                    <p className="text-xl font-bold tracking-tight text-[#F5F7FA]">{name}</p>
                    <p className="mt-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8FB1F0]">
                        <span className="h-px w-6 bg-[#2D63D6]" /> All rights reserved.
                    </p>
                </div>
                
                <div className="mt-8 flex items-center gap-6 sm:mt-0">
                    {socials.map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center gap-2 text-sm font-semibold tracking-wide text-[#A9B4C0] transition hover:text-[#2D63D6]"
                            aria-label={social.label}
                        >
                            <span className="opacity-70 transition-transform group-hover:scale-110 group-hover:opacity-100">{socialIcons[social.icon]}</span>
                            <span className="hidden sm:block">{social.label}</span>
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
