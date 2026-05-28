import { Swiper, SwiperSlide } from "swiper/react";
// @ts-ignore
import "swiper/css";

import { Autoplay, EffectFade } from "swiper/modules";
// @ts-ignore
import "swiper/css/effect-fade";

import "../../css/swiper.css";
import { photos } from "../../ts/old/photosold.ts";
import {useMemo} from "react";

export default function HomeSwiper() {

    // flatten all countries → an array
    // const allPhotos = Object.values(photos).flat();
    // const allPhotos = Object.values(photos).flat().sort(() => Math.random() - 0.5);

    // stabilize random with memo hooks
    const allPhotos = useMemo(
        () => Object.values(photos).flat().sort(() => Math.random() - 0.5),
        []
    );

    return (
        <section className="min-h-screen bg-white flex items-center relative overflow-hidden">

            <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center px-10 py-20">

                {/* LEFT */}
                <div className="relative z-10">

                    <div className="mb-8 text-[10px] tracking-[0.6em] uppercase text-black/40">
                        Issue I
                    </div>

                    <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] tracking-tight mb-10">
                        The Ésque
                        <br />
                        Trilogy
                    </h1>

                    <p className="text-lg text-black/60 max-w-sm leading-relaxed mb-12">
                        A vision to document the world through moment,
                        structure, and narrative.
                    </p>

                    <div className="flex items-center gap-4 text-black/40 text-sm">
                        <div className="w-10 h-px bg-black/30" />
                        Editorial Series
                    </div>

                </div>

                {/* RIGHT */}
                <div className="relative h-[600px] w-full">

                    <Swiper
                        modules={[Autoplay, EffectFade]}
                        effect="fade"
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        speed={1200}
                        loop
                        className="h-full w-full"

/*
                        2
                        modules={[Autoplay]}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        speed={1200}
                        loop
                        className="h-full w-full"


                        3
                        modules={[Autoplay]}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        speed={800}
                        loop
                        className="h-full w-full"

                        */
                    >
                        {allPhotos.map((img, index) => (
                            <SwiperSlide key={index}>

                                <div className="relative w-full h-[600px]">

                                    {/* MAIN */}
                                    <img
                                        src={img}
                                        //className="absolute right-0 top-0 w-[75%] h-[85%] object-cover shadow-xl transition-all duration-[1200ms]"
                                        className="absolute right-0 top-0 w-[75%] h-[85%] object-cover shadow-xl transition-all duration-[1200ms] ease-out"
                                    />

                                    {/* SMALL */}
                                    <img
                                        src={allPhotos[(index + 1) % allPhotos.length]}
                                        //className="absolute bottom-0 left-[10%] w-[45%] h-[45%] object-cover shadow-lg transition-all duration-[1200ms]"
                                        className="absolute bottom-0 left-[10%] w-[45%] h-[45%] object-cover shadow-lg transition-all duration-[1200ms] ease-out"
                                    />

                                </div>

                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>

            </div>
        </section>
    );
}