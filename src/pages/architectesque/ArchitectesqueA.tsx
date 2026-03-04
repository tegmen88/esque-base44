export default function ArchitectOverviewStrict() {
    const projects = [
        { title: "Milano Linear", image: "/images/arch1.jpg" },
        { title: "Tokyo Vertical", image: "/images/arch2.jpg" },
        { title: "Stockholm Concrete", image: "/images/arch3.jpg" },
        { title: "Berlin Facade", image: "/images/arch4.jpg" },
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
                            <div className="aspect-[3/4] overflow-hidden">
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