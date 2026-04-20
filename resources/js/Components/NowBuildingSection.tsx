export default function NowBuildingSection() {
    return (
        <section className="section-surface glass-surface border-b border-white/5 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
                <article className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-10">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#2D63D6]/15 blur-3xl" />
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8FB1F0]">Now Building</p>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
                        Portfolio Intelligence Dashboard
                    </h2>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A9B4C0] sm:text-base">
                        A private dashboard for tracking project delivery velocity, proposal pipeline, and engineering metrics in one view.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#8FB1F0]">
                            React + Laravel
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#8FB1F0]">
                            In Active Development
                        </span>
                        <span className="rounded-full border border-[#2D63D6]/40 bg-[#2D63D6]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#9EC0FF]">
                            68% Complete
                        </span>
                    </div>
                </article>
            </div>
        </section>
    );
}
