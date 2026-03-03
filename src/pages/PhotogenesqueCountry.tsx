import { useParams } from "react-router-dom";

export default function PhotogenesqueCountry() {
    const { country } = useParams();

    return (
        <div className="py-20 text-2xl">
            {country}
        </div>
    );
}