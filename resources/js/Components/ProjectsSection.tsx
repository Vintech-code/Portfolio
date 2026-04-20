import ProjectCard from '@/Components/ProjectCard';
import { Project } from '@/types';

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    return (
        <section id="projects" className="section-surface bg-[#081B2B] py-20 sm:py-32 border-b border-white/5">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">     
                <div className="reveal-up mb-16 lg:mb-24 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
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
                    </div>
                </div>

                <div className="space-y-32">
                    {projects.map((project, index) => (
                        <div key={project.title} className="reveal-up">
                            <ProjectCard
                                project={project}
                                reverse={index % 2 !== 0}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
