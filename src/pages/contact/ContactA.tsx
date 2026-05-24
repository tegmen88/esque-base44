import Button from "../others/buttons/ButtonNew";

export default function ContactA() {

    return (

        <section className="py-32 bg-white">

            <div className="max-w-2xl mx-auto px-6">

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-16">
                    Contact
                </h1>

                <p className="text-lg mb-16 text-black/70">
                    For collaborations, editorial inquiries or licensing requests.
                </p>

                <form
                    action="https://formspree.io/f/xdawnpba"
                    method="POST"
                    className="space-y-10"
                >

                    {/* NAME */}

                    <div className="relative">

                        <input
                            type="text"
                            name="name"
                            required
                            placeholder=" "
                            className="peer w-full border-b border-black/30 py-3 focus:outline-none"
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


                    {/* EMAIL */}

                    <div className="relative">

                        <input
                            type="email"
                            name="email"
                            required
                            placeholder=" "
                            className="peer w-full border-b border-black/30 py-3 focus:outline-none"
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


                    {/* MESSAGE */}

                    <div className="relative">

            <textarea
                name="message"
                rows={6}
                required
                placeholder=" "
                className="peer w-full border-b border-black/30 py-3 resize-none focus:outline-none"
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


                    <Button type="submit">
                        Send Message
                    </Button>

                </form>

            </div>

        </section>

    )

}