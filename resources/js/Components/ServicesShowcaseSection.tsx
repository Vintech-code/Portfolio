import {
    FaArrowRight,
    FaCode,
    FaMobileAlt,
} from 'react-icons/fa';
import { MdOutlineDesktopWindows, MdOutlineLanguage } from 'react-icons/md';
import {
    SiCss,
    SiFlutter,
    SiLaravel,
    SiMysql,
    SiNodedotjs,
    SiReact,
    SiTailwindcss,
    SiTypescript,
} from 'react-icons/si';

const groupedTools = [
    {
        title: 'Frontend',
        tools: [
            { name: 'React', icon: <SiReact className="h-7 w-7 text-[#61DAFB]" /> },
            {
                name: 'React Native',
                icon: <SiReact className="h-7 w-7 text-[#61DAFB]" />,
            },
            { name: 'Flutter', icon: <SiFlutter className="h-7 w-7 text-[#54C5F8]" /> },
            {
                name: 'TypeScript',
                icon: <SiTypescript className="h-7 w-7 text-[#3178C6]" />,
            },
            {
                name: 'Tailwind',
                icon: <SiTailwindcss className="h-7 w-7 text-[#38BDF8]" />,
            },
            { name: 'Plain CSS', icon: <SiCss className="h-7 w-7 text-[#1572B6]" /> },
        ],
    },
    {
        title: 'Backend',
        tools: [
            { name: 'Laravel', icon: <SiLaravel className="h-7 w-7 text-[#FF2D20]" /> },
            { name: 'Node.js', icon: <SiNodedotjs className="h-7 w-7 text-[#539E43]" /> },
        ],
    },
    {
        title: 'Database',
        tools: [
            { name: 'MySQL', icon: <SiMysql className="h-7 w-7 text-[#4479A1]" /> },
        ],
    },
];

export default function ServicesShowcaseSection() {
    return (
        <section className="section-surface bg-[#071826] py-20 sm:py-24">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
                <div className="reveal-up mb-10 text-center sm:mb-12">
                    <h2 className="text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
                        Building Innovative{' '}
                        <span className="text-[#2D63D6]">Web Solutions</span>
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm text-[#A9B4C0] sm:text-base">
                        Experienced in desktop and web app development with modern,
                        scalable technologies.
                    </p>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="grid gap-4">
                        <article className="reveal-up elevate-card rounded-xl border border-white/10 bg-[#0B1E2E] p-6 sm:p-7">
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#2D63D6]">
                                <FaCode className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <p className="text-xs font-medium text-[#8FB1F0]">Creative Solutions</p>
                            <h3 className="mt-2 text-3xl font-bold leading-tight text-[#F5F7FA]">
                                Skills and Expertise
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-[#A9B4C0] sm:text-base">
                                Using modern tools organized by stack focus for clean,
                                scalable, and production-ready applications.
                            </p>
                            <div className="mt-6 space-y-4">
                                {groupedTools.map((group) => (
                                    <div key={group.title}>
                                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8FB1F0]">
                                            {group.title}
                                        </p>
                                        <div className="mt-2 flex flex-wrap gap-3">
                                            {group.tools.map((tool) => (
                                                <span
                                                    key={tool.name}
                                                    title={tool.name}
                                                    aria-label={tool.name}
                                                    className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#DDE5EE] transition hover:border-[#2D63D6]/50 hover:bg-[#2D63D6]/10"
                                                >
                                                    {tool.icon}
                                                    <span>{tool.name}</span>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </article>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <article className="reveal-up elevate-card rounded-xl border border-white/10 bg-[#0B1E2E] p-6">
                                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#2D63D6]">
                                    <MdOutlineDesktopWindows className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <h4 className="text-xl font-semibold text-[#F5F7FA]">Web Development Services</h4>
                                <p className="mt-2 text-sm leading-6 text-[#A9B4C0]">
                                    Customized web solutions tailored to your business goals.
                                </p>
                                <a
                                    href="#contact"
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2D63D6] transition hover:text-[#4B7DE4]"
                                >
                                    Contact <FaArrowRight className="h-3.5 w-3.5" />
                                </a>
                            </article>

                            <article className="reveal-up elevate-card rounded-xl border border-white/10 bg-[#0B1E2E] p-6">
                                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#2D63D6]">
                                    <FaMobileAlt className="h-5 w-5" aria-hidden="true" />
                                </div>
                                <h4 className="text-xl font-semibold text-[#F5F7FA]">Mobile App Development</h4>
                                <p className="mt-2 text-sm leading-6 text-[#A9B4C0]">
                                    Creating user-friendly mobile apps with reliable performance.
                                </p>
                                <a
                                    href="#contact"
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2D63D6] transition hover:text-[#4B7DE4]"
                                >
                                    Contact <FaArrowRight className="h-3.5 w-3.5" />
                                </a>
                            </article>
                        </div>
                    </div>

                    <div className="grid gap-4">
                        <article className="reveal-up elevate-card relative overflow-hidden rounded-xl border border-white/10 bg-[#0B1E2E] p-6 sm:p-7">
                            <div className="pointer-events-none absolute bottom-4 right-4 text-[#2D63D6]/10">
                                <MdOutlineLanguage className="h-24 w-24" aria-hidden="true" />
                            </div>
                            <p className="text-xs font-medium text-[#8FB1F0]">Creative Solutions</p>
                            <h3 className="mt-2 text-3xl font-bold leading-tight text-[#F5F7FA]">
                                Responsive Web Design
                            </h3>
                            <p className="mt-2 max-w-sm text-sm leading-6 text-[#A9B4C0] sm:text-base">
                                Creating engaging and mobile-friendly websites across devices.
                            </p>
                        </article>

                        <article className="reveal-up elevate-card relative overflow-hidden rounded-xl border border-white/10 bg-[#0B1E2E] p-6 sm:min-h-[240px] sm:p-7">
                            <div className="pointer-events-none absolute bottom-3 right-3 text-[#2D63D6]/10">
                                <MdOutlineDesktopWindows className="h-28 w-28" aria-hidden="true" />
                            </div>
                            <p className="text-xs font-medium text-[#8FB1F0]">Creative Solutions</p>
                            <h3 className="mt-2 text-3xl font-bold leading-tight text-[#F5F7FA]">
                                High-Quality Web Development
                            </h3>
                            <p className="mt-2 max-w-sm text-sm leading-6 text-[#A9B4C0] sm:text-base">
                                Delivering custom digital products with clean code and strong
                                long-term maintainability.
                            </p>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
}