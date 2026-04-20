import { TechItem } from '@/types';

interface TechStackStripProps {
    items: TechItem[];
}

export default function TechStackStrip({ items }: TechStackStripProps) {
    return (
        <section className="border-y border-white/5 bg-[#0D2233]">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-y-3 py-4 text-center text-sm font-medium tracking-wide text-[#A9B4C0] sm:grid-cols-4 lg:grid-cols-7 lg:text-left">
                    {items.map((item) => (
                        <span key={item.label}>{item.label}</span>
                    ))}
                </div>
            </div>
        </section>
    );
}
