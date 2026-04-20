export interface NavItem {
    label: string;
    href: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};

export interface TechItem {
    label: string;
}

export interface Service {
    title: string;
    icon: 'browser' | 'mobile' | 'cloud';
}

export interface Stat {
    value: string;
    label: string;
}

export interface Project {
    title: string;
    tags: string[];
    description: string;
    problem?: string;
    solution?: string;
    outcome?: string;
    githubUrl: string;
    projectUrl?: string;
    appType?: 'web' | 'apk';
    image: string;
    imageAlt: string;
    imagePosition: 'left' | 'right';
}

export interface SocialLink {
    label: string;
    href: string;
    icon: 'mail' | 'github' | 'linkedin';
}
