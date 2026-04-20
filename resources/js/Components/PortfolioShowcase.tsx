import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/types';

interface PortfolioShowcaseProps {
    projects: Project[];
}

const techStack = [
    { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'ReactJS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
    { name: 'Node JS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
    { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
];

export default function PortfolioShowcase({ projects }: PortfolioShowcaseProps) {
    const [activeTab, setActiveTab] = useState('Tech Stack');
    const tabs = ['Projects', 'Certificates', 'Tech Stack'];

    return (
        <section className="section-surface glass-surface relative w-full overflow-hidden border-y border-white/5 bg-[#071826]/45 py-24 backdrop-blur-[2px] sm:py-32">
            {/* Ambient glowing blobs */}
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px]" />
            <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[150px]" />

            <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold tracking-tight text-[#E6EDF4] sm:text-5xl">
                    Portfolio Showcase
                </h2>
                <p className="mt-4 text-base text-[#A9B4C0] max-w-2xl mx-auto">
                    Explore my journey through projects, certifications, and technical expertise. Each section represents a milestone in my continuous learning path.
                </p>

                {/* Tabs */}
                <div className="mt-12 flex justify-center gap-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`relative flex items-center gap-2 overflow-hidden rounded-2xl px-8 py-4 text-sm font-semibold transition-all ${
                                activeTab === tab
                                    ? 'glass-card text-white shadow-[0_0_15px_rgba(45,99,214,0.3)] border-[#2D63D6]/30'
                                    : 'glass-card text-[#A9B4C0] hover:bg-[#152538]/70 hover:text-white border border-transparent'
                            }`}
                        >
                            {activeTab === tab ? (
                                <motion.span
                                    layoutId="portfolio-tab-active"
                                    className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-[#1A3354]/75 to-[#173B67]/75"
                                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                                    aria-hidden="true"
                                />
                            ) : null}
                            {tab === 'Tech Stack' && (
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l9 4.5v11L12 22l-9-4.5v-11L12 2zm0 2.2l-6.8 3.4L12 11l6.8-3.4L12 4.2zm-7.6 5.3v8l6.8 3.3v-8l-6.8-3.3zm15.2 0l-6.8 3.3v8l6.8-3.3v-8z"/></svg>
                            )}
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="mt-16">
                    <AnimatePresence mode="wait">
                        {activeTab === 'Projects' && (
                            <motion.div
                                key="projects"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="grid grid-cols-1 gap-6 md:grid-cols-2"
                            >
                                {projects.map((project) => (
                                    <article
                                        key={project.title}
                                        className="glass-card overflow-hidden rounded-3xl text-left shadow-[0_18px_40px_rgba(3,9,16,0.35)]"
                                    >
                                        <div className="relative aspect-video overflow-hidden bg-[#0B1E2E]">
                                            <img
                                                src={project.image}
                                                alt={project.imageAlt}
                                                className="h-full w-full object-cover"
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
                                            <p className="text-sm leading-7 text-[#A9B4C0]">
                                                {project.description}
                                            </p>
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
                                                        {project.appType === 'apk'
                                                            ? 'Open APK'
                                                            : 'View Live Site'}
                                                    </a>
                                                ) : (
                                                    <span className="text-sm font-semibold text-[#8FB1F0]">
                                                        APK Build Available
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </motion.div>
                        )}

                        {activeTab === 'Tech Stack' && (
                            <motion.div
                                key="tech-stack"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
                            >
                                {techStack.map((tech) => (
                                    <div
                                        key={tech.name}
                                        className="glass-card flex flex-col items-center justify-center gap-4 rounded-3xl p-8 transition-transform hover:-translate-y-1 hover:border-[#2D63D6]/30 hover:shadow-[0_0_30px_rgba(45,99,214,0.15)]"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="h-16 w-16 object-contain" />
                                        <span className="text-sm font-semibold text-[#E6EDF4]">{tech.name}</span>
                                    </div>
                                ))}
                            </motion.div>
                        )}

                        {activeTab === 'Certificates' && (
                            <motion.div
                                key="certificates"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="glass-card rounded-3xl py-20 text-[#A9B4C0]"
                            >
                                Content for Certificates coming soon...
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}