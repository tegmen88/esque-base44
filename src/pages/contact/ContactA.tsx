import Button from "../buttons/ButtonNew";

export default function ContactA() {
    return (
        <section className="py-18 md:py-24 bg-white">

            <div className="max-w-2xl mx-auto px-6">

                {/* HEADER */}

                <p className="
                    uppercase
                    tracking-[0.24em]
                    text-[10px]
                    text-black/35
                    mb-5
                ">
                    Ésque Journal
                </p>

                <h1 className="
                    font-serif
                    text-4xl
                    sm:text-5xl
                    leading-none
                    tracking-tight
                    text-black/95
                    mb-10
                ">
                    Contact
                </h1>

                {/* INTRO */}

                <div className="
                    space-y-5
                    mb-12

                    text-[15px]
                    sm:text-[16px]
                    leading-8
                    text-black/68
                ">

                    <p>
                        Ésque is a personal independent editorial journal created
                        as a long-form visual archive exploring architecture,
                        atmosphere, movement and cultural memory.
                    </p>

                    <p>
                        All photographs, visual material and editorial content
                        published on this website are original works created for
                        Ésque and remain protected by copyright.
                    </p>

                    <p>
                        Reuse, reproduction or distribution without prior written
                        permission is not permitted.
                    </p>

                    <p>
                        For editorial inquiries, licensing requests or questions
                        regarding the journal, please use the contact form below.
                    </p>

                </div>

                {/* FORM */}

                <form
                    action="https://formspree.io/f/xpqgplqq"
                    method="POST"
                    className="space-y-8"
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
                                border-black/20
                                bg-transparent
                                py-3

                                focus:outline-none
                                focus:border-black/70

                                transition-all
                                duration-300
                            "
                        />

                        <label
                            className="
                                absolute
                                left-0
                                top-3

                                text-black/55

                                transition-all
                                duration-200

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
                            className="
                                peer
                                w-full
                                border-b
                                border-black/20
                                bg-transparent
                                py-3

                                focus:outline-none
                                focus:border-black/70

                                transition-all
                                duration-300
                            "
                        />

                        <label
                            className="
                                absolute
                                left-0
                                top-3

                                text-black/55

                                transition-all
                                duration-200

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
                            className="
                                peer
                                w-full
                                border-b
                                border-black/20
                                bg-transparent
                                py-3

                                resize-none

                                focus:outline-none
                                focus:border-black/70

                                transition-all
                                duration-300
                            "
                        />

                        <label
                            className="
                                absolute
                                left-0
                                top-3

                                text-black/55

                                transition-all
                                duration-200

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

                    {/* BUTTON */}

                    <div className="pt-2">

                        <Button type="submit">
                            Send Message
                        </Button>

                    </div>

                </form>

            </div>

        </section>
    );
}