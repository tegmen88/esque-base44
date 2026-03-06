import Button from "./Button";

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

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        required
                        className="w-full border-b border-black/30 py-3 focus:outline-none"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        className="w-full border-b border-black/30 py-3 focus:outline-none"
                    />

                    <textarea
                        name="message"
                        rows={6}
                        placeholder="Message"
                        required
                        className="w-full border-b border-black/30 py-3 focus:outline-none resize-none"
                    />

{/*                    <button
                        type="submit"
                        className="border border-black px-6 py-3 hover:bg-black hover:text-white transition"
                    >
                        Send message
                    </button>*/}

                    <Button type={"submit"}>Send Message</Button>

                </form>

            </div>

        </section>

    )

}