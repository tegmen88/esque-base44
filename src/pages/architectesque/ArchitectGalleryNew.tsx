import { useEffect, useState } from "react"
import { getArchitectGalleryImages } from "../../api/api"

type ArchitectGalleryProps = {
    project: string
    fallbackImages?: readonly string[]
}

export default function ArchitectGallery({
                                             project,
                                             fallbackImages = [],
                                         }: ArchitectGalleryProps) {
    const [selected, setSelected] = useState(0)
    const [images, setImages] = useState<string[]>([...fallbackImages])

    useEffect(() => {
        async function loadImages() {
            try {
                const result = await getArchitectGalleryImages(project)

                if (result.length > 0) {
                    setImages(result.map((img) => img.url))
                    setSelected(0)
                }
            } catch (error) {
                console.error(error)
            }
        }

        void loadImages()
    }, [project])

    if (!images || images.length === 0) return null

    return (
        <section className="mb-20 md:mb-32 pt-10 border-t border-black/10">
            <div className="mb-8">
                <p className="text-xs tracking-[0.3em] text-black/50 mb-4">
                    ARCHITECTÉSQUE GALLERY
                </p>

                <h2 className="text-3xl font-serif">
                    Image archive
                </h2>
            </div>

            <div className="relative mb-5 group">
                <img
                    src={images[selected]}
                    alt={`Gallery image ${selected + 1}`}
                    className="w-full h-[42vh] sm:h-[56vh] md:h-[72vh] object-cover rounded-sm transition-all duration-700"
                    style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                />

                <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-2 text-sm font-medium">
                    {selected + 1}/{images.length}
                </div>

                <button
                    type="button"
                    onClick={() =>
                        setSelected((prev) =>
                            prev === 0 ? images.length - 1 : prev - 1
                        )
                    }
                    className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/80 backdrop-blur-sm items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                    aria-label="Previous image"
                >
                    ←
                </button>

                <button
                    type="button"
                    onClick={() =>
                        setSelected((prev) =>
                            prev === images.length - 1 ? 0 : prev + 1
                        )
                    }
                    className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/80 backdrop-blur-sm items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                    aria-label="Next image"
                >
                    →
                </button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
                {images.map((img, index) => (
                    <button
                        type="button"
                        key={`${img}-${index}`}
                        onClick={() => setSelected(index)}
                        className={`relative flex-shrink-0 transition-all duration-300 ${
                            selected === index
                                ? "opacity-100"
                                : "opacity-60 hover:opacity-100"
                        }`}
                        aria-label={`Open gallery image ${index + 1}`}
                    >
                        <img
                            src={img}
                            alt={`Thumbnail ${index + 1}`}
                            className={`w-28 h-20 sm:w-36 sm:h-24 object-cover rounded-sm border transition-all duration-300 ${
                                selected === index
                                    ? "border-black"
                                    : "border-transparent"
                            }`}
                        />
                    </button>
                ))}
            </div>
        </section>
    )
}