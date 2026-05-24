import { useState } from "react";
import { z } from "zod";
import Button from "../others/buttons/Button";

const contactSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    message: z.string().min(5, "Message is too short"),
});

export default function ContactA() {

    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
        };

        const result = contactSchema.safeParse(data);

        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        setError(null);

        await fetch("https://formspree.io/f/xdawnpba", {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json",
            },
        });

        alert("Message sent");
    }

    return (
        <section className="py-32 bg-white">

            <div className="max-w-2xl mx-auto px-6">

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-16">
                    Contact
                </h1>

                <p className="text-lg mb-16 text-black/70">
                    For collaborations, editorial inquiries or licensing requests.
                </p>

                <form onSubmit={handleSubmit} className="space-y-10">

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="w-full border-b border-black/30 py-3 focus:outline-none"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="w-full border-b border-black/30 py-3 focus:outline-none"
                    />

                    <textarea
                        name="message"
                        rows={6}
                        placeholder="Message"
                        className="w-full border-b border-black/30 py-3 focus:outline-none resize-none"
                    />

                    {error && <p className="text-red-500">{error}</p>}

                    <Button type="submit">Send Message</Button>

                </form>

            </div>

        </section>
    );
}