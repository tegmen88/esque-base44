export default function Contact() {

    return (

        <section className="py-32 bg-white">

            <div className="max-w-2xl mx-auto px-6">

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-16">
                    Contact
                </h1>

                <p className="text-lg mb-12 text-black/70">
                    For collaborations, editorial inquiries or licensing requests.
                </p>


                <form
                    action="https://formspree.io/f/xdawnpba"
                    method="POST"
                    className="space-y-8"
                >

                    {/* NAME */}

                    <div>
                        <label className="block text-sm mb-2">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            required
                            className="w-full border border-black/20 p-3"
                        />
                    </div>


                    {/* EMAIL */}

                    <div>
                        <label className="block text-sm mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full border border-black/20 p-3"
                        />
                    </div>


                    {/* MESSAGE */}

                    <div>
                        <label className="block text-sm mb-2">
                            Message
                        </label>

                        <textarea
                            name="message"
                            rows={6}
                            required
                            className="w-full border border-black/20 p-3"
                        />
                    </div>


                    {/* BUTTON */}

                    <button
                        type="submit"
                        className="border border-black px-6 py-3 hover:bg-black hover:text-white transition"
                    >
                        Send Message
                    </button>

                </form>

            </div>

        </section>

    )

}