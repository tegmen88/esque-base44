import { useParams } from "react-router-dom";
import { architectProjects } from "../ts/architectProjects";

export default function ArchitectDetail() {

    const { project } = useParams<{ project: string }>();

    if (!project) {
        return <div className="py-40 text-center">Project not found</div>;
    }

    const data =
        architectProjects[project as keyof typeof architectProjects];

    if (!data) {
        return <div className="py-40 text-center">Project not found</div>;
    }

    return (
        <article className="bg-white">

            {/* HERO */}
            <div className="w-full h-[70vh]">
                <img
                    src={data.hero}
                    className="w-full h-full object-cover"
                    alt={data.title}
                />
            </div>

            <div className="max-w-5xl mx-auto px-6 py-24">

                <h1 className="text-5xl font-serif mb-4">
                    {data.title}
                </h1>

                <p className="text-black/60 mb-20">
                    {data.location}
                </p>

            </div>

        </article>
    );
}