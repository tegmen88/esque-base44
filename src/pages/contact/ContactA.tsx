import Button from "../others/buttons/ButtonNew";

export default function ContactA() {
    return (
        <section className="py-24 md:py-32 bg-white">
            <div className="max-w-2xl mx-auto px-6">
                <p className="uppercase tracking-[0.25em] text-[11px] text-black/40 mb-6">
                    Ésque Journal
                </p>

                <h1 className="text-4xl sm:text-5xl font-serif mb-12">
                    Contact
                </h1>

                <div className="space-y-6 mb-16 text-base sm:text-lg leading-relaxed text-black/70">
                    <p>
                        Ésque is a personal, independent editorial project created as a
                        non-commercial visual journal.
                    </p>

                    <p>
                        All photographs, visual material and editorial content published on
                        this website are created by the author and are protected by copyright.
                        No material may be copied, reproduced, downloaded, distributed or used
                        without prior written permission.
                    </p>

                    <p>
                        For questions about the project, editorial inquiries or permission
                        requests, please use the contact form below.
                    </p>
                </div>

                <form
                    action="https://formspree.io/f/xdawnpba"
                    method="POST"
                    className="space-y-10"
                >
                    <div className="relative">
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder=" "
                            className="peer w-full border-b border-black/30 bg-transparent py-3 focus:outline-none focus:border-black transition"
                        />

                        <label
                            className="
                                absolute left-0 top-3 text-black/60
                                transition-all duration-200
                                peer-placeholder-shown:top-3
                                peer-placeholder-shown:text-base
                                peer-focus:-top-3
                                peer-focus:text-sm
                                peer-not-placeholder-shown:-top-3
                                peer-not-placeholder-shown:text-sm
                                pointer-events-none
                            "
                        >
                            Name
                        </label>
                    </div>

                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder=" "
                            className="peer w-full border-b border-black/30 bg-transparent py-3 focus:outline-none focus:border-black transition"
                        />

                        <label
                            className="
                                absolute left-0 top-3 text-black/60
                                transition-all duration-200
                                peer-placeholder-shown:top-3
                                peer-placeholder-shown:text-base
                                peer-focus:-top-3
                                peer-focus:text-sm
                                peer-not-placeholder-shown:-top-3
                                peer-not-placeholder-shown:text-sm
                                pointer-events-none
                            "
                        >
                            Email
                        </label>
                    </div>

                    <div className="relative">
                        <textarea
                            name="message"
                            rows={6}
                            required
                            placeholder=" "
                            className="peer w-full border-b border-black/30 bg-transparent py-3 resize-none focus:outline-none focus:border-black transition"
                        />

                        <label
                            className="
                                absolute left-0 top-3 text-black/60
                                transition-all duration-200
                                peer-placeholder-shown:top-3
                                peer-placeholder-shown:text-base
                                peer-focus:-top-3
                                peer-focus:text-sm
                                peer-not-placeholder-shown:-top-3
                                peer-not-placeholder-shown:text-sm
                                pointer-events-none
                            "
                        >
                            Message
                        </label>
                    </div>

                    <div className="pt-4">
                        <Button type="submit">
                            Send Message
                        </Button>
                    </div>
                </form>
            </div>
        </section>
    );
}