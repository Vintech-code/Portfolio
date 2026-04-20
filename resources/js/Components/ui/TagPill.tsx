interface TagPillProps {
    label: string;
}

export default function TagPill({ label }: TagPillProps) {
    return (
        <span className="rounded-full border border-white/10 bg-[#162737] px-3 py-1 text-[11px] font-medium tracking-wide text-[#C4CED8] transition hover:border-[#2D63D6]/45 hover:text-[#D6E3F5]">
            {label}
        </span>
    );
}
