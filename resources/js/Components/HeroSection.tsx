import { FaAward } from 'react-icons/fa';
import { MdDesignServices } from 'react-icons/md';
import { SiReact } from 'react-icons/si';
import Button from '@/Components/ui/Button';

interface HeroSectionProps {
    name: string;
    title: string;
    greeting: string;
    portraitSrc: string;
}

export default function HeroSection({
    name,
    title,
    greeting,
    portraitSrc,
}: HeroSectionProps) {
    return (
        <section
            id="home"
            className="section-surface relative overflow-hidden border-b border-white/5 bg-[radial-gradient(circle_at_76%_28%,rgba(45,99,214,0.20),transparent_36%),linear-gradient(180deg,#071826_0%,#081b2b_100%)] pt-24 lg:pt-32"
        >
            <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-5 pb-2 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-8 lg:pb-0">
                <div className="reveal-up space-y-5 text-center lg:max-w-[620px] lg:space-y-8 lg:text-left">
                    <div className="flex items-center justify-center gap-5 lg:justify-start">
                        <span className="hidden h-px w-24 bg-[#2D63D6] lg:block" aria-hidden="true" />
                        <p className="text-[44px] font-semibold leading-none tracking-tight text-[#F5F7FA] sm:text-[48px] lg:text-[48px]">
                            {greeting}
                            <span className="text-[#2D63D6]">.</span>
                        </p>
                    </div>
                    <div className="space-y-1 lg:space-y-2">
                        <p className="text-[52px] font-medium tracking-tight text-[#E6EDF4] sm:text-[58px] lg:text-[62px]">
                            I&apos;m {name}
                        </p>
                        <span className="mx-auto block h-[3px] w-28 bg-[#2D63D6] lg:hidden" />
                        <h1 className="text-[40px] font-extrabold leading-[1] tracking-tight text-[#F5F7FA] sm:text-[64px] lg:text-[66px] lg:whitespace-nowrap">
                            {title}
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-5 lg:justify-start lg:pt-4">
                        <Button href="#contact" variant="primary" className="min-w-[148px]">
                            Got a project?
                        </Button>
                        <Button href="#projects" variant="secondary" className="min-w-[148px]">
                            My resume
                        </Button>
                    </div>
                </div>

                <div className="reveal-scale relative mt-6 flex h-[500px] w-full items-end justify-center lg:mt-0 lg:h-[660px] lg:justify-end">
                    {/* Soft background glow */}
                    <div className="absolute right-1/2 top-10 h-[340px] w-[340px] translate-x-1/2 rounded-full bg-[#2D63D6]/20 blur-3xl lg:right-10 lg:top-20 lg:h-[470px] lg:w-[470px] lg:translate-x-0" />

                    {/* Floating Element 1 - Top Left */}
                    <div className="absolute left-4 top-16 z-20 flex animate-[floatY_4s_ease-in-out_infinite] items-center gap-3 rounded-2xl border border-white/5 bg-white/10 px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-md lg:left-14 lg:top-32">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/20 text-orange-400">
                            <FaAward size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white">Top Rated</p>
                            <p className="text-xs text-white/70">Developer</p>
                        </div>
                    </div>

                    {/* Floating Element 2 - Bottom Left */}
                    <div className="absolute bottom-12 left-0 z-20 flex animate-[floatY_5s_ease-in-out_infinite_reverse] items-center gap-3 rounded-xl border border-white/5 bg-white/10 px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-md lg:bottom-28 lg:left-8">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-[#2D63D6]">
                            <MdDesignServices size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white">UI/UX</p>
                            <p className="text-xs text-white/70">Creative Design</p>
                        </div>
                    </div>

                    {/* Floating Element 3 - Right Circular Badge */}
                    <div className="absolute right-2 top-1/2 z-20 flex h-20 w-20 animate-[floatY_6s_ease-in-out_infinite] items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md lg:right-0">
                        <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-gradient-to-tr from-[#2D63D6] to-cyan-400">
                            <SiReact size={32} className="text-white" />
                        </div>
                    </div>

                    {/* Decorative Geometric Dots */}
                    <div className="absolute right-1/4 top-10 h-3 w-3 rounded-full bg-red-400 blur-[1px]" />
                    <div className="absolute bottom-1/4 left-1/3 h-2 w-2 rounded-full bg-cyan-400 blur-[1px]" />
                    <div className="absolute right-8 top-1/4 h-3 w-3 rounded-full bg-yellow-400 blur-[1px]" />

                    <img
                        src={portraitSrc}
                        alt={`${name} portrait`}
                        className="relative z-10 h-full w-auto object-contain drop-shadow-2xl lg:h-[620px]"
                    />
                </div>
            </div>
        </section>
    );
}
