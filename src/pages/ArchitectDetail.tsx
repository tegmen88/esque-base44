
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import { getArchitectArticle } from "../api/api-architectesque"

import type {
    ArchitectProject,
    ArchitectSection,
} from "../ts/architectTypes"

import ArchitectureHero from "./archdetail/ArchitectureHero"
import ArchitectureBreadcrumb from "./archdetail/ArchitectureBreadcrumb"
import ArchitectureCards from "./archdetail/ArchitectureCards"
import ArchitectureSidebar from "./archdetail/ArchitectureSidebar"

type Section = ArchitectSection

function findSection<T extends Section["type"]>(
    sections: readonly Section[],
    type: T
): Extract<Section, { type: T }> | undefined {
    return sections.find(
        (section): section is Extract<Section, { type: T }> =>
            section.type === type
    )
}

export default function ArchitectDetail() {
    const { project } = useParams<{ project: string }>()

    const [data, setData] = useState<ArchitectProject | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        let active = true

        async function loadArticle() {
            if (!project) {
                if (active) {
                    setError(true)
                    setLoading(false)
                }
                return
            }

            try {
                const article: ArchitectProject =
                    await getArchitectArticle(project)

                if (active) {
                    setData(article)
                    setError(false)
                }
            } catch (err) {
                console.error("Architecture article error:", err)

                if (active) {
                    setData(null)
                    setError(true)
                }
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        void loadArticle()

        return () => {
            active = false
        }
    }, [project])

    if (loading) {
        return (
            <div className="py-32 text-center">
                Loading architecture project...
            </div>
        )
    }

    if (error || !data) {
        return (
            <div className="py-32 text-center">
                Project not found
            </div>
        )
    }

    const sections: readonly Section[] = data.sections

    const imageText = findSection(sections, "image-text")
    const fullImage = findSection(sections, "full-image")
    const twoImages = findSection(sections, "two-images")
    const video = findSection(sections, "video")
    const quote = findSection(sections, "quote")
    const magazine = findSection(sections, "arch-magazine")

    return (
        <div className="w-full bg-[#F6F4F0] text-[#181816]">
            <div className="mx-auto max-w-[1120px] px-5 pb-12 pt-5 sm:px-6 md:px-7">
                <ArchitectureBreadcrumb data={data} />

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_210px]">
                    <div className="min-w-0">
                        <h1 className="text-[47px] sm:text-[54px] md:text-[60px]">
                            {data.title}
                        </h1>

                        {data.subtitle && (
                            <p className="!mt-3 !max-w-none text-[14px] font-medium text-black/75">
                                {data.subtitle}
                            </p>
                        )}

                        <ArchitectureHero
                            data={data}
                            imageText={imageText}
                        />

                        {data.intro && (
                            <p className="!mt-7 !max-w-[760px] text-[13px]">
                                {data.intro}
                            </p>
                        )}

                        <ArchitectureCards
                            data={data}
                            imageText={imageText}
                            fullImage={fullImage}
                            twoImages={twoImages}
                            video={video}
                            quote={quote}
                            magazine={magazine}
                        />
                    </div>

                    <ArchitectureSidebar data={data} />
                </div>
            </div>
        </div>
    )
}
