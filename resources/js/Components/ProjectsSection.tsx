import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Project } from '@/types';

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const filters = useMemo(() => {
        const base = ['All', 'Web App', 'Mobile App', 'React', 'React Native'];
        const dynamic = Array.from(new Set(projects.flatMap((project) => project.tags)));

        return Array.from(new Set([...base, ...dynamic]));
    }, [projects]);

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'All') {
            return projects;
        }

        return projects.filter((project) => project.tags.includes(activeFilter));
    }, [projects, activeFilter]);

    return (
        <section
            id="projects"
            className="section-surface glass-surface border-b border-white/5 bg-[#081B2B]/52 py-20 sm:py-32"
        >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
                <div className="reveal-up mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <div className="mb-6 flex items-center gap-4">
                            <span className="h-px w-12 bg-[#2D63D6]" aria-hidden="true" />
                            <span className="text-xs font-semibold uppercase tracking-widest text-[#2D63D6]">
                                Portfolio
                            </span>
                        </div>
                        <h2 className="text-4xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
                            Selected <span className="text-[#2D63D6]">Projects</span>
                        </h2>
                            <p className="mt-3 text-sm leading-7 text-[#A9B4C0] sm:text-base">
                            Use filters to explore project types and open each case study for full problem-solution-outcome details.
                        </p>
                    </div>
                </div>

                <div className="mb-8 flex flex-wrap gap-2">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                                activeFilter === filter
                                    ? 'border-[#2D63D6]/50 bg-[#2D63D6]/14 text-[#AFCBFF]'
                                    : 'border-white/10 bg-white/5 text-[#8FB1F0] hover:border-white/20 hover:text-[#CFE1FF]'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {filteredProjects.map((project) => (
                        <motion.article
                            key={project.title}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                            className="glass-card overflow-hidden rounded-3xl"
                        >
                            <div className="relative aspect-video overflow-hidden bg-[#0B1E2E]">
                                <img
                                    src={project.image}
                                    alt={project.imageAlt}
                                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                                />
                            </div>
                            <div className="space-y-4 p-6">
                                <h3 className="text-2xl font-bold tracking-tight text-[#F5F7FA]">
                                    {project.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={`${project.title}-${tag}`}
                                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8FB1F0]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm leading-7 text-[#A9B4C0]">{project.description}</p>
                                <div className="flex flex-wrap items-center gap-5 pt-2">
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-sm font-semibold text-[#F5F7FA] transition hover:text-[#2D63D6]"
                                    >
                                        Source Code
                                    </a>
                                    {project.projectUrl ? (
                                        <a
                                            href={project.projectUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm font-semibold text-[#2D63D6] transition hover:text-[#4B7DE4]"
                                        >
                                            {project.appType === 'apk' ? 'Open APK' : 'View Live Site'}
                                        </a>
                                    ) : (
                                        <span className="text-sm font-semibold text-[#8FB1F0]">APK Build Available</span>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => setSelectedProject(project)}
                                        className="text-sm font-semibold text-[#9EC0FF] transition hover:text-[#C7DBFF]"
                                    >
                                        View Case Study
                                    </button>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedProject ? (
                    <>
                        <motion.button
                            key="backdrop"
                            type="button"
                            aria-label="Close case study"
                            className="fixed inset-0 z-[90] bg-[#020812]/65"
                            onClick={() => setSelectedProject(null)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.aside
                            key="drawer"
                            className="glass-card fixed right-0 top-0 z-[95] h-screen w-full max-w-xl overflow-y-auto border-l border-white/10 p-6 sm:p-8"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8FB1F0]">
                                    Case Study
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(null)}
                                    className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-[#CFE1FF] transition hover:border-white/30"
                                >
                                    Close
                                </button>
                            </div>
                            <h3 className="text-3xl font-extrabold tracking-tight text-[#F5F7FA]">
                                {selectedProject.title}
                            </h3>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {selectedProject.tags.map((tag) => (
                                    <span
                                        key={`${selectedProject.title}-drawer-${tag}`}
                                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8FB1F0]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-6 space-y-4 border-l border-[#2D63D6]/35 pl-4">
                                <p className="text-sm leading-7 text-[#C8D4DF]">
                                    <span className="font-semibold text-[#A7C7FF]">Problem:</span>{' '}
                                    {selectedProject.problem || 'Needed a clean, scalable experience with strong usability and maintainable implementation.'}
                                </p>
                                <p className="text-sm leading-7 text-[#C8D4DF]">
                                    <span className="font-semibold text-[#A7C7FF]">Solution:</span>{' '}
                                    {selectedProject.solution || 'Built with modular architecture, clear interaction design, and production-ready frontend patterns.'}
                                </p>
                                <p className="text-sm leading-7 text-[#C8D4DF]">
                                    <span className="font-semibold text-[#A7C7FF]">Outcome:</span>{' '}
                                    {selectedProject.outcome || 'Improved user clarity and project maintainability with a polished delivery-ready result.'}
                                </p>
                            </div>

                            <div className="mt-8">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.imageAlt}
                                    className="w-full rounded-2xl border border-white/10"
                                />
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-4">
                                <a
                                    href={selectedProject.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-[#F5F7FA] transition hover:border-[#2D63D6]/50 hover:text-[#CDE0FF]"
                                >
                                    Source Code
                                </a>
                                {selectedProject.projectUrl ? (
                                    <a
                                        href={selectedProject.projectUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-lg border border-[#2D63D6]/40 bg-[#2D63D6]/10 px-4 py-2 text-sm font-semibold text-[#A9C8FF] transition hover:bg-[#2D63D6]/20"
                                    >
                                        {selectedProject.appType === 'apk' ? 'Open APK' : 'View Live Site'}
                                    </a>
                                ) : null}
                            </div>
                        </motion.aside>
                    </>
                ) : null}
            </AnimatePresence>
        </section>
    );
}
