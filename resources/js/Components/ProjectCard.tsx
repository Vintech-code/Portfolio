import Button from '@/Components/ui/Button';
import { Project } from '@/types';

interface ProjectCardProps {
    project: Project;
    reverse?: boolean;
}

export default function ProjectCard({ project, reverse = false }: ProjectCardProps) {
    return (
        <article
            className={`grid items-center gap-12 lg:grid-cols-12 lg:gap-16 ${reverse ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}`}
        >
            <div className={`space-y-6 lg:col-span-5 ${reverse ? 'lg:pl-8' : 'lg:pr-8'}`}>
                <div className="flex items-center gap-4">
                    <span className="h-px w-10 bg-[#2D63D6]" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#2D63D6]">Featured</span>
                </div>
                <h3 className="text-4xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-5xl">
                    {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                        <p key={tag} className="text-xs font-medium uppercase tracking-wider text-[#8FB1F0]">
                            {tag} <span className="ml-2 text-white/20 last:hidden">•</span>
                        </p>
                    ))}
                </div>
                <p className="max-w-xl text-base leading-8 text-[#A9B4C0]">
                    {project.description}
                </p>
                {project.problem || project.solution || project.outcome ? (
                    <div className="space-y-2 border-l border-[#2D63D6]/30 pl-4">
                        {project.problem ? (
                            <p className="text-sm text-[#C8D4DF]">
                                <span className="font-semibold text-[#8FB1F0]">Problem:</span> {project.problem}
                            </p>
                        ) : null}
                        {project.solution ? (
                            <p className="text-sm text-[#C8D4DF]">
                                <span className="font-semibold text-[#8FB1F0]">Solution:</span> {project.solution}
                            </p>
                        ) : null}
                        {project.outcome ? (
                            <p className="text-sm text-[#C8D4DF]">
                                <span className="font-semibold text-[#8FB1F0]">Outcome:</span> {project.outcome}
                            </p>
                        ) : null}
                    </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-6 pt-4">
                    <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="primary">
                        Source Code
                    </Button>
                    <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-2 text-sm font-semibold tracking-wide text-[#F5F7FA] transition hover:text-[#2D63D6]"
                    >
                        View Live Site
                        <span className="block transition-transform group-hover:translate-x-1">→</span>
                    </a>
                </div>
            </div>

            <div className="lg:col-span-7">
                <a href={project.projectUrl} target="_blank" rel="noreferrer" className="group block relative overflow-hidden rounded-xl bg-[#0B1E2E] aspect-video">
                    <div className="absolute inset-0 bg-[#2D63D6]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10" />
                    <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                </a>
            </div>
        </article>
    );
}
