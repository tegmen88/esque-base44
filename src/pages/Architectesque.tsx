export default function ArchitectOverviewSoft() {
    const projects = [
        { title: "Milano Linear", image: "/images/arch1.jpg", tall: true },
        { title: "Tokyo Vertical", image: "/images/arch2.jpg", tall: false },
        { title: "Stockholm Concrete", image: "/images/arch3.jpg", tall: false },
        { title: "Berlin Facade", image: "/images/arch4.jpg", tall: true },
    ];

    return (
        <section className="py-32 bg-white">
            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-5xl font-serif mb-20">
                    Architectésque
                </h1>

                <div className="grid md:grid-cols-2 gap-16">
                    {projects.map((project) => (
                        <div key={project.title} className="group cursor-pointer">
                            <div
                                className={`overflow-hidden ${
                                    project.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                                }`}
                            >
                                <img
                                    src={project.image}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="mt-6">
                                <h2 className="text-xl font-serif">
                                    {project.title}
                                </h2>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}