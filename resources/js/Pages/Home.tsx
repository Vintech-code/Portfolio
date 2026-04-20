import AboutSection from '@/Components/AboutSection';
import ContactSection from '@/Components/ContactSection';
import Footer from '@/Components/Footer';
import HeroSection from '@/Components/HeroSection';
import Navbar from '@/Components/Navbar';
import ProjectsSection from '@/Components/ProjectsSection';
import ServicesShowcaseSection from '@/Components/ServicesShowcaseSection';
import { NavItem, Project, Service, SocialLink, Stat } from '@/types';
import { Head } from '@inertiajs/react';
import { useEffect } from 'react';

const navItems: NavItem[] = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contacts', href: '#contact' },
];

const services: Service[] = [
    { title: 'Website Development', icon: 'browser' },
    { title: 'App Development', icon: 'mobile' },
    { title: 'Website Hosting', icon: 'cloud' },
];

const stats: Stat[] = [
    { value: '120+', label: 'Completed Projects' },
    { value: '95%', label: 'Client Satisfaction' },
    { value: '10+', label: 'Years of experience' },
];

const projects: Project[] = [
    {
        title: 'Battleship',
        tags: ['HTML', 'CSS', 'Javascript', 'Node.js'],
        description:
            'Used core Javascript concepts to implement basic data structures through a terminal-based game of Battleship. Ships are tracked as they are hit or missed.',
        githubUrl: 'https://github.com',
        projectUrl: 'https://example.com',
        image: '/images/projects/battleship.svg',
        imageAlt: 'Battleship project preview',
        imagePosition: 'right',
    },
    {
        title: 'Movie Titles API',
        tags: ['HTML', 'CSS', 'Javascript', 'API', 'Version control'],
        description:
            'Uses a public movie API to build a collection view from A to Z. It also counts how many movies exist in each container and allows users to curate favorites.',
        githubUrl: 'https://github.com',
        projectUrl: 'https://example.com',
        image: '/images/projects/movie-api.svg',
        imageAlt: 'Movie API project preview',
        imagePosition: 'left',
    },
    {
        title: 'Javascript Calculator',
        tags: ['HTML', 'CSS', 'Javascript', 'Node.js'],
        description:
            'A command-line calculator that uses basic algorithmic branching and input parsing in Javascript to produce arithmetic results in a terminal workflow.',
        githubUrl: 'https://github.com',
        projectUrl: 'https://example.com',
        image: '/images/projects/calculator.svg',
        imageAlt: 'Javascript calculator project preview',
        imagePosition: 'right',
    },
    {
        title: 'SaaS Landing Page',
        tags: ['HTML', 'CSS'],
        description:
            'A clean SaaS landing page that combines grid and flexbox composition to present a modern product story with feature highlights and conversion calls-to-action.',
        githubUrl: 'https://github.com',
        projectUrl: 'https://example.com',
        image: '/images/projects/saas.svg',
        imageAlt: 'SaaS landing page project preview',
        imagePosition: 'left',
    },
];

const socials: SocialLink[] = [
    { label: 'Email', href: 'mailto:Clark@example.com', icon: 'mail' },
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
];

export default function Home() {
    useEffect(() => {
        const revealElements = document.querySelectorAll<HTMLElement>(
            '.reveal-up, .reveal-scale',
        );

        if (revealElements.length === 0) {
            return;
        }

        if (!('IntersectionObserver' in window)) {
            revealElements.forEach((element) => {
                element.classList.add('is-visible');
            });

            return;
        }

        const observer = new IntersectionObserver(
            (entries, activeObserver) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add('is-visible');
                    activeObserver.unobserve(entry.target);
                });
            },
            {
                threshold: 0.16,
                rootMargin: '0px 0px -8% 0px',
            },
        );

        revealElements.forEach((element) => {
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <Head title="Clark Vincent | Portfolio" />
            <div className="min-h-screen bg-[#071826] text-[#F5F7FA]">
                <Navbar name="Clark Vincent" items={navItems} />
                <main>
                    <HeroSection
                        greeting="Hello"
                        name="Clark"
                        title="Full Stack Developer"
                        portraitSrc="/images/profile.png"
                    />
                    <AboutSection services={services} stats={stats} />
                    <ServicesShowcaseSection />
                    <ProjectsSection projects={projects} />
                    <ContactSection />
                </main>
                <Footer name="Clark Vincent Cabatuan" socials={socials} />
            </div>
        </>
    );
}
