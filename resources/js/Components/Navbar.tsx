import { NavItem } from '@/types';
import { HiBars3 } from 'react-icons/hi2';
import { useEffect, useState } from 'react';

interface NavbarProps {
    name: string;
    items: NavItem[];
}

export default function Navbar({ name, items }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            const maxScrollable =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress = maxScrollable > 0 ? (y / maxScrollable) * 100 : 0;

            setIsScrolled(y > 24);
            setScrollProgress(Math.min(Math.max(progress, 0), 100));
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
                isScrolled
                    ? 'glass-card border-white/15 bg-[#071826]/58 shadow-[0_12px_36px_rgba(3,9,16,0.35)]'
                    : 'border-white/8 bg-[#071826]/30 backdrop-blur-md'
            }`}
        >
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#2D63D6] via-[#8FB1F0] to-[#2D63D6] transition-[width] duration-150"
                style={{ width: `${scrollProgress}%` }}
                aria-hidden="true"
            />
            <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
                <a
                    href="#home"
                    className="text-2xl font-semibold tracking-tight text-[#F5F7FA] transition hover:text-white sm:text-lg sm:tracking-wide"
                >
                    {name}
                </a>
                <button
                    type="button"
                    aria-label="Open navigation menu"
                    className="inline-flex items-center justify-center text-[#C7D3DE] md:hidden"
                >
                    <HiBars3 className="h-7 w-7" aria-hidden="true" />
                </button>
                <nav className="hidden items-center gap-8 text-sm font-medium text-[#A9B4C0] md:flex">
                    {items.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="relative transition-colors duration-300 hover:text-[#2D63D6] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#2D63D6] after:transition-all after:duration-300 hover:after:w-full"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
}
