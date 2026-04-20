import { NavItem } from '@/types';
import { HiBars3 } from 'react-icons/hi2';

interface NavbarProps {
    name: string;
    items: NavItem[];
}

export default function Navbar({ name, items }: NavbarProps) {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#071826]/82 backdrop-blur-md">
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
