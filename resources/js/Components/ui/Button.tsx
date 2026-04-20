import { AnchorHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    children: ReactNode;
    variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        'border border-transparent bg-[#2D63D6] text-white shadow-[0_8px_22px_rgba(45,99,214,0.28)] hover:-translate-y-0.5 hover:bg-[#4B7DE4] hover:shadow-[0_12px_30px_rgba(45,99,214,0.36)] focus-visible:ring-2 focus-visible:ring-[#4B7DE4]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071826]',
    secondary:
        'border border-[#2D63D6] bg-[#0B1E2E]/30 text-white hover:-translate-y-0.5 hover:bg-[#2D63D6]/10 focus-visible:ring-2 focus-visible:ring-[#4B7DE4]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071826]',
    ghost:
        'border border-transparent bg-transparent px-0 text-[#F5F7FA] underline-offset-4 hover:text-[#2D63D6] hover:underline',
};

export default function Button({
    children,
    variant = 'primary',
    className = '',
    ...props
}: ButtonProps) {
    return (
        <a
            className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition duration-300 ${variantClasses[variant]} ${className}`}
            {...props}
        >
            {children}
        </a>
    );
}
