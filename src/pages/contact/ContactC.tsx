import Button from "../buttons/ButtonNew"

export default function ContactA() {
    return (
        <section className="bg-white text-[#181816]">

            <div className="mx-auto max-w-[1120px] px-5 pb-14 pt-8 sm:px-6 md:px-7">

                {/* HEADER */}

                <div className="max-w-[720px]">

                    <h1 className="text-[48px] sm:text-[58px] md:text-[66px]">
                        Contact
                    </h1>

                    <p className="hero !mt-4 !max-w-[620px] text-[15px] leading-[1.65] text-black/65">
                        For editorial inquiries, licensing requests or questions
                        regarding Ésque, use the form below.
                    </p>

                </div>


                {/* FORM AREA */}

                <div className="mt-10 border-t border-black/10 pt-8">

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-[210px_minmax(0,1fr)]">

                        {/* LEFT */}

                        <div>

                            <div className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                                Message
                            </div>

                            <h2 className="!mt-2 !mb-0 text-[26px]">
                                Write to Ésque
                            </h2>

                            <p className="!mt-3 !mb-0 !max-w-[180px] text-[11px] leading-[1.65] text-black/50">
                                Editorial, licensing and general inquiries.
                            </p>

                        </div>


                        {/* FORM */}

                        <form
                            action="https://formspree.io/f/xnppbzne"
                            method="POST"
                            className="max-w-[650px]"
                        >

                            {/* NAME */}

                            <div className="relative">

                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder=" "
                                    className="
                                        peer
                                        w-full
                                        border-b
                                        border-black/15
                                        bg-transparent
                                        px-0
                                        pb-3
                                        pt-5
                                        text-[13px]
                                        text-[#181816]
                                        outline-none
                                        transition-colors
                                        focus:border-black/60
                                    "
                                />

                                <label
                                    className="
                                        pointer-events-none
                                        absolute
                                        left-0
                                        top-5
                                        text-[13px]
                                        text-black/45
                                        transition-all

                                        peer-focus:top-0
                                        peer-focus:text-[9px]
                                        peer-focus:uppercase
                                        peer-focus:tracking-[0.18em]

                                        peer-not-placeholder-shown:top-0
                                        peer-not-placeholder-shown:text-[9px]
                                        peer-not-placeholder-shown:uppercase
                                        peer-not-placeholder-shown:tracking-[0.18em]
                                    "
                                >
                                    Name
                                </label>

                            </div>


                            {/* EMAIL */}

                            <div className="relative mt-7">

                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder=" "
                                    className="
                                        peer
                                        w-full
                                        border-b
                                        border-black/15
                                        bg-transparent
                                        px-0
                                        pb-3
                                        pt-5
                                        text-[13px]
                                        text-[#181816]
                                        outline-none
                                        transition-colors
                                        focus:border-black/60
                                    "
                                />

                                <label
                                    className="
                                        pointer-events-none
                                        absolute
                                        left-0
                                        top-5
                                        text-[13px]
                                        text-black/45
                                        transition-all

                                        peer-focus:top-0
                                        peer-focus:text-[9px]
                                        peer-focus:uppercase
                                        peer-focus:tracking-[0.18em]

                                        peer-not-placeholder-shown:top-0
                                        peer-not-placeholder-shown:text-[9px]
                                        peer-not-placeholder-shown:uppercase
                                        peer-not-placeholder-shown:tracking-[0.18em]
                                    "
                                >
                                    Email
                                </label>

                            </div>


                            {/* MESSAGE */}

                            <div className="relative mt-7">

                                <textarea
                                    name="message"
                                    rows={5}
                                    required
                                    placeholder=" "
                                    className="
                                        peer
                                        w-full
                                        resize-none
                                        border-b
                                        border-black/15
                                        bg-transparent
                                        px-0
                                        pb-3
                                        pt-5
                                        text-[13px]
                                        leading-[1.7]
                                        text-[#181816]
                                        outline-none
                                        transition-colors
                                        focus:border-black/60
                                    "
                                />

                                <label
                                    className="
                                        pointer-events-none
                                        absolute
                                        left-0
                                        top-5
                                        text-[13px]
                                        text-black/45
                                        transition-all

                                        peer-focus:top-0
                                        peer-focus:text-[9px]
                                        peer-focus:uppercase
                                        peer-focus:tracking-[0.18em]

                                        peer-not-placeholder-shown:top-0
                                        peer-not-placeholder-shown:text-[9px]
                                        peer-not-placeholder-shown:uppercase
                                        peer-not-placeholder-shown:tracking-[0.18em]
                                    "
                                >
                                    Message
                                </label>

                            </div>


                            {/* BUTTON */}

                            <div className="mt-7">
                                <Button type="submit">
                                    Send Message
                                </Button>
                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    )
}