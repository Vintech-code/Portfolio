interface MetricsStripProps {
    items: Array<{ label: string; value: string }>;
}

export default function MetricsStrip({ items }: MetricsStripProps) {
    return (
        <section className="section-surface glass-surface border-y border-white/5 py-8">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-5 px-5 sm:grid-cols-4 sm:px-6 lg:px-8">
                {items.map((item) => (
                    <article key={item.label} className="glass-card rounded-2xl px-5 py-4 text-center">
                        <p className="text-3xl font-extrabold tracking-tight text-[#F5F7FA]">{item.value}</p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#8FB1F0]">
                            {item.label}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}
