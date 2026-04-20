import { Stat } from '@/types';

interface StatItemProps {
    stat: Stat;
}

export default function StatItem({ stat }: StatItemProps) {
    return (
        <div className="rounded-lg border border-white/5 bg-[#0B1E2E]/35 px-3 py-4 text-center lg:border-transparent lg:bg-transparent lg:px-0 lg:py-0 lg:text-left">
            <p className="text-4xl font-bold tracking-tight text-[#F5F7FA] lg:text-4xl">
                {stat.value.includes('+') ? (
                    <>
                        {stat.value.replace('+', '')}
                        <span className="text-[#2D63D6]">+</span>
                    </>
                ) : stat.value.includes('%') ? (
                    <>
                        {stat.value.replace('%', '')}
                        <span className="text-[#2D63D6]">%</span>
                    </>
                ) : (
                    stat.value
                )}
            </p>
            <p className="mt-2 text-sm leading-snug text-[#A9B4C0] lg:text-sm">{stat.label}</p>
        </div>
    );
}
