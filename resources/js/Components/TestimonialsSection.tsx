const testimonials = [
    {
        quote: 'Delivered exactly what we needed with clear communication and clean architecture from start to production.',
        name: 'Product Lead',
        company: 'Atlas Commerce',
    },
    {
        quote: 'Strong engineering discipline and fast turnaround. The UI quality and maintainability were outstanding.',
        name: 'Operations Manager',
        company: 'Nova Systems',
    },
    {
        quote: 'Clark translates requirements into reliable features quickly and proactively suggests better technical options.',
        name: 'Startup Founder',
        company: 'Zenith Labs',
    },
];

export default function TestimonialsSection() {
    return (
        <section className="section-surface glass-surface border-b border-white/5 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
                <div className="mb-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8FB1F0]">Testimonials</p>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
                        What collaborators say
                    </h2>
                </div>
                <div className="grid gap-5 md:grid-cols-3">
                    {testimonials.map((item) => (
                        <article key={item.name + item.company} className="glass-card rounded-2xl p-6">
                            <p className="text-sm leading-7 text-[#C8D4DF]">"{item.quote}"</p>
                            <p className="mt-5 text-sm font-bold text-[#F5F7FA]">{item.name}</p>
                            <p className="text-xs uppercase tracking-[0.12em] text-[#8FB1F0]">{item.company}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
