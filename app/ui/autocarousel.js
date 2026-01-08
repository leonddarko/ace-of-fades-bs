// app/components/ui/AutoEmblaCarousel.tsx
"use client";

import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronDown, Scissors } from "lucide-react";

export default function AutoEmblaCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", skipSnaps: false },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  useEffect(() => {
    if (emblaApi) console.log("Embla API ready:", emblaApi.slideNodes());
  }, [emblaApi]);

  const slides = [
    {
      id: 0,
      bImage: "bg-[url('/assets/haircut_1.PNG')]",
      heading: "ACE OF FADES",
      subheading: "BARBERSHOP",
    },
    {
      id: 1,
      bImage: "bg-[url('/assets/haircut_2.PNG')]",
      heading: "ACE OF FADES",
      subheading: "BARBERSHOP",
    },
    {
      id: 2,
      bImage: "bg-[url('/assets/haircut_3.PNG')]",
      heading: "ACE OF FADES",
      subheading: "BARBERSHOP",
    },
  ];

  const [grab, setGrab] = useState("cursor-grab");

  return (
    <div
      ref={emblaRef}
      className={`relative overflow-hidden ${grab} transition-all select-none`}
      onMouseDown={() => grab === "cursor-grab" && setGrab("cursor-grabbing")}
      onMouseUp={() => grab === "cursor-grabbing" && setGrab("cursor-grab")}
    >
      {/* Slides */}
      <div id="top" className="flex">
        {slides.map((item) => (
          <div key={item.id} className="flex-[0_0_100%] relative">
            <div
              className={`relative h-screen bg-black ${item.bImage} bg-cover bg-center rounded-b-3xl shadow-xl transition-all`}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-b-3xl" />

              {/* Content */}
              <div className="absolute z-10 h-1/3 flex flex-col justify-start items-center gap-2 px-6 md:px-16 pb-32 space-y-3 bottom-0 w-full group">
                <Scissors size={25} className=" text-gray-200 -rotate-90 m-auto group-hover:rotate-0 transition-all leading-2" />
                <div className="text-center">
                  <h1
                    className="text-white font-notoserif text-3xl font-bold leading-10"
                    style={{ animation: 'fadeInUp 1.5s ease forwards' }}
                  >
                    {item.heading}
                  </h1>
                  <p
                    className="text-white/50 font-notosans"
                    style={{ animation: 'fadeInUp 1.5s ease forwards' }}
                  >
                    {item.subheading}
                  </p>
                </div>


                <div style={{ animation: 'fadeInUp 1.5s ease forwards' }} className=" flex justify-center items-center gap-2">
                  <a href="/#down">
                    <div className="p-2 backdrop-blur-md bg-zinc-600/50 shadow-sm rounded-full hover:bg-zinc-800/70 transition-all animate-bounce">
                      <ChevronDown size={20} className="text-white" />
                    </div>
                  </a>

                  <button
                    href="/book"
                    className="inline-block backdrop-blur-lg bg-zinc-700/50 hover:bg-zinc-800/70 shadow-sm text-white px-10 py-2 rounded-full font-semibold hover:scale-105 transition hover:cursor-pointer"
                  >
                    Book Appointment
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Down Indicator */}
      {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a href="/#down">
          <div className="p-2 backdrop-blur-md bg-zinc-500/50 shadow-sm rounded-full hover:bg-zinc-500/70 transition-all">
            <ChevronDown size={20} className="text-white" />
          </div>
        </a>
      </div> */}
    </div>
  );
}