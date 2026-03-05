export default function Contact() {

    return (

        <section className="py-24 md:py-32 bg-white">

            <div className="max-w-2xl mx-auto px-6">

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-12 md:mb-16">
                    Contact
                </h1>

                <p className="text-base sm:text-lg text-black/70 mb-12">
                    For collaborations, editorial inquiries or licensing requests.
                </p>


                <form
                    action="https://formspree.io/f/xdawnpba"
                    method="POST"
                    className="space-y-8"
                >

                    {/* NAME */}

                    <div>
                        <label className="block text-sm mb-2 text-black/70">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            required
                            className="w-full border border-black/20 p-3 focus:outline-none focus:border-black transition"
                        />
                    </div>


                    {/* EMAIL */}

                    <div>
                        <label className="block text-sm mb-2 text-black/70">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full border border-black/20 p-3 focus:outline-none focus:border-black transition"
                        />
                    </div>


                    {/* MESSAGE */}

                    <div>
                        <label className="block text-sm mb-2 text-black/70">
                            Message
                        </label>

                        <textarea
                            name="message"
                            rows={6}
                            required
                            className="w-full border border-black/20 p-3 focus:outline-none focus:border-black transition"
                        />
                    </div>


                    {/* BUTTON */}

                    <button
                        type="submit"
                        className="border border-black px-6 py-3 font-serif text-sm tracking-wide hover:bg-black hover:text-white transition"
                    >
                        Send Message
                    </button>

                </form>

            </div>

        </section>

    )

}