import { useParams } from "react-router-dom";

export default function ArchitectDetail() {
    const { project } = useParams();

    return (
        <div className="py-40 text-center">
            <h1 className="text-5xl font-serif">
                {project}
            </h1>
        </div>
    );
}