import ServiceItem from '@/Components/ServiceItem';
import StatItem from '@/Components/StatItem';
import { Service, Stat } from '@/types';

interface AboutSectionProps {
    services: Service[];
    stats: Stat[];
}

export default function AboutSection({ services, stats }: AboutSectionProps) {
    return (
        <section id="about" className="section-surface glass-surface relative border-b border-white/5 bg-[#05131E]/50 py-20 sm:py-32">
            <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-8">
                
                {/* Text Content - Minimal & Editorial */}
                <div className="reveal-up col-span-12 lg:col-span-5 lg:pr-8">
                    <div className="mb-6 flex items-center gap-4">
                        <span className="h-px w-12 bg-[#2D63D6]" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#2D63D6]">
                            Introduction
                        </span>
                    </div>
                    <h2 className="text-4xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-5xl lg:leading-[1.1]">
                        Architecting digital experiences.
                    </h2>
                    <p className="mt-6 text-base leading-relaxed text-[#A9B4C0] lg:mt-8 lg:text-lg lg:leading-8">
                        I started my software journey from photography. Through that, I
                        learned to love creating from scratch. Since then, this has led
                        me to software development as it fulfills my love for learning and
                        building scalable, enterprise-grade applications.
                    </p>
                    
                    <div className="mt-10 grid grid-cols-3 divide-x divide-white/5 border-t border-white/5 pt-8">      
                        {stats.map((stat) => (
                            <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                                <p className="text-3xl font-bold text-[#F5F7FA]">{stat.value}</p>
                                <p className="mt-1 text-xs font-medium text-[#8FB1F0] uppercase tracking-wider">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Services List - Clean grouped zones */}
                <div className="reveal-up col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
                    <div className="flex flex-col space-y-2">
                        {services.map((service, index) => (
                            <div 
                                key={service.title} 
                                className="group relative flex items-center justify-between border-b border-white/5 py-6 transition-colors hover:border-[#2D63D6]/30"
                            >
                                <h3 className="text-xl font-medium text-[#E6EDF4] transition-colors group-hover:text-[#2D63D6]">
                                    {service.title}
                                </h3>
                                <span className="text-sm font-bold text-white/20 transition-colors group-hover:text-[#2D63D6]/50">
                                    0{index + 1}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
