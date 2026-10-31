
type LegalSection = {
    title: string
    paragraphs: string[]
}

type LegalPageLayoutProps = {
    eyebrow: string
    title: string
    introduction: string
    sections: LegalSection[]
}

export default function LegalPageLayout({
                                            eyebrow,
                                            title,
                                            introduction,
                                            sections,
                                        }: LegalPageLayoutProps) {
    return (
        <main className="mx-auto max-w-4xl px-6 sm:px-8 py-20 md:py-28">
            <header className="mb-16 md:mb-20">
                <p className="mb-6 text-xs tracking-[0.28em] uppercase text-black/40">
                    {eyebrow}
                </p>

                <h1 className="mb-8 font-serif text-4xl sm:text-5xl md:text-6xl">
                    {title}
                </h1>

                <p className="max-w-2xl font-serif text-lg leading-relaxed text-black/60">
                    {introduction}
                </p>
            </header>

            <div className="border-t border-black/10">
                {sections.map((section) => (
                    <section
                        key={section.title}
                        className="grid gap-5 border-b border-black/10 py-9 md:grid-cols-3 md:gap-10"
                    >
                        <h2 className="font-serif text-xl">
                            {section.title}
                        </h2>

                        <div className="space-y-4 md:col-span-2">
                            {section.paragraphs.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className="text-sm sm:text-base leading-7 text-black/60"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    )
}
