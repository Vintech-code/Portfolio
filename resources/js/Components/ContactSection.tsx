import Button from '@/Components/ui/Button';

export default function ContactSection() {
    return (
        <section id="contact" className="section-surface glass-surface bg-[#05131E]/48 pb-24 pt-20 sm:pb-32 sm:pt-24">
            <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="reveal-up lg:col-span-5 space-y-8">
                    <div className="flex items-center gap-4">
                        <span className="h-px w-12 bg-[#2D63D6]" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#2D63D6]">
                            Contact
                        </span>
                    </div>
                    <h2 className="text-4xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
                        Let&apos;s build something <span className="text-[#2D63D6]">great.</span>
                    </h2>
                    <p className="max-w-md text-base leading-relaxed text-[#A9B4C0] lg:text-lg">
                        Have an idea or a project in mind? Use the form to reach out and let&apos;s get the conversation started.
                    </p>
                </div>

                <div className="reveal-up lg:col-span-6 lg:col-start-7 lg:mt-6">
                    <form className="space-y-10 border-t border-white/5 pt-8 lg:border-t-0 lg:pt-0 lg:pl-10 lg:border-l">
                        <div className="relative group">
                            <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-[#8FB1F0]">Name</label>    
                            <input
                                id="name"
                                type="text"
                                className="mt-4 w-full border-0 border-b border-white/10 bg-transparent px-0 py-3 text-lg text-[#F5F7FA] placeholder:text-white/20 transition-colors focus:border-[#2D63D6] focus:ring-0 group-hover:border-white/30"
                                placeholder="Your full name"
                            />
                        </div>
                        <div className="relative group">
                            <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-[#8FB1F0]">Email</label>   
                            <input
                                id="email"
                                type="email"
                                className="mt-4 w-full border-0 border-b border-white/10 bg-transparent px-0 py-3 text-lg text-[#F5F7FA] placeholder:text-white/20 transition-colors focus:border-[#2D63D6] focus:ring-0 group-hover:border-white/30"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div className="relative group">
                            <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-[#8FB1F0]">Message</label> 
                            <textarea
                                id="message"
                                rows={4}
                                className="mt-4 w-full resize-none border-0 border-b border-white/10 bg-transparent px-0 py-3 text-lg text-[#F5F7FA] placeholder:text-white/20 transition-colors focus:border-[#2D63D6] focus:ring-0 group-hover:border-white/30"
                                placeholder="Tell me about your project goals..."
                            />
                        </div>
                        <div className="pt-2">
                            <Button href="mailto:jensen@example.com" variant="primary" className="min-w-[180px]">
                                Send Message
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
