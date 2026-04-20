import AboutSection from '@/Components/AboutSection';
import PortfolioShowcase from '@/Components/PortfolioShowcase';
import ContactSection from '@/Components/ContactSection';
import Footer from '@/Components/Footer';
import ScrollToTopButton from '@/Components/FloatingContactCTA';
import HeroSection from '@/Components/HeroSection';
import MetricsStrip from '@/Components/MetricsStrip';
import Navbar from '@/Components/Navbar';
import NowBuildingSection from '@/Components/NowBuildingSection';
import ParticlesBackground from '@/Components/lightswind/particles-background';
import ProjectsSection from '../Components/ProjectsSection';
import TestimonialsSection from '@/Components/TestimonialsSection';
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

const metrics = [
    { label: 'Production Projects', value: '32' },
    { label: 'Average Response Time', value: '<24h' },
    { label: 'Stack Coverage', value: '12+' },
    { label: 'Current Availability', value: 'Open' },
];

const projects: Project[] = [
    {
        title: 'AniTrack',
        tags: ['React', 'Tailwind CSS', 'Vite', 'Web App', 'Mobile App'],
        description:
            'A personal anime watchlist and episode tracker available on web and mobile, focused on quick progress updates, release reminders, and a clean modern UI.',
        problem:
            'Anime tracking across devices felt fragmented and users missed updates because progress and release reminders lived in separate tools.',
        solution:
            'Designed a unified watchlist with quick progress actions, release visibility, and responsive web-mobile parity for continuity.',
        outcome:
            'Improved user consistency across sessions and reduced friction when tracking ongoing seasonal shows.',
        githubUrl: 'https://github.com',
        projectUrl: 'https://ani-drift.vercel.app/',
        appType: 'web',
        image: '/images/projects/AniTrack.png',
        imageAlt: 'AniTrack project preview',
        imagePosition: 'right',
    },
    {
        title: 'DevoVerse',
        tags: ['React Native', 'Firebase', 'Mobile App', 'APK'],
        description:
            'A devotional mobile app built for daily spiritual growth. This project is distributed as an APK build for Android.',
        problem:
            'Daily devotional habits often break because content discovery and progress continuity are too heavy on mobile.',
        solution:
            'Built a React Native experience with Firebase-backed session continuity and a simplified daily journey for fast re-entry.',
        outcome:
            'Created an APK-ready mobile app that supports lightweight daily routines and stronger retention behavior.',
        githubUrl: 'https://github.com',
        appType: 'apk',
        image: '/images/projects/DevoVerse.png',
        imageAlt: 'DevoVerse project preview',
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
            <div className="relative min-h-screen overflow-hidden bg-[#071826] text-[#F5F7FA]">
                <div className="pointer-events-none fixed inset-0 z-0">
                    <ParticlesBackground
                        colors={['#A8CCFF', '#8FB1F0', '#D8EBFF']}
                        countDesktop={120}
                        countTablet={90}
                        countMobile={64}
                        size={3.8}
                        zIndex={0}
                        height="100vh"
                    />
                </div>
                <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_15%_10%,rgba(45,99,214,0.07),transparent_34%),radial-gradient(circle_at_85%_35%,rgba(143,177,240,0.06),transparent_32%)]" />

                <div className="glass-shell relative z-10">
                <Navbar name="Clark Vincent" items={navItems} />
                <main className="relative z-10">
                    <HeroSection
                        greeting="Hello"
                        name="Clark"
                        title="Full Stack Developer"
                        subtitle="I build scalable web and mobile products with clean architecture, thoughtful interaction design, and delivery-ready execution."
                        portraitSrc="/images/profile.png"
                    />
                    <MetricsStrip items={metrics} />
                    <AboutSection services={services} stats={stats} />
                    <PortfolioShowcase projects={projects} />
                    <ProjectsSection projects={projects} />
                    <NowBuildingSection />
                    <TestimonialsSection />
                    <ContactSection />
                </main>
                <ScrollToTopButton />
                <Footer name="Clark Vincent Cabatuan" socials={socials} />
                </div>
            </div>
        </>
    );
}
