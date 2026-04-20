import { useEffect, useState } from 'react';

export default function FloatingContactCTA() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsVisible(window.scrollY > 0);

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const goToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            type="button"
            onClick={goToTop}
            aria-label="Go to top"
            className={`fixed right-5 top-1/2 z-[90] inline-flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-[#79AFFF]/60 bg-[#133154]/88 text-xl font-bold text-[#EAF2FF] shadow-[0_18px_40px_rgba(4,10,18,0.58)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#1A4270] hover:text-white ${
                isVisible
                    ? 'pointer-events-auto opacity-100 animate-[floatY_2.4s_ease-in-out_infinite]'
                    : 'pointer-events-none opacity-0'
            }`}
        >
            ↑
        </button>
    );
}
