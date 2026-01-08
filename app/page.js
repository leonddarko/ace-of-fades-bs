"use client"

import { ChevronUp, Gem } from "lucide-react";
import AutoEmblaCarousel from "./ui/autocarousel";
import Image from "next/image";

export default function Home() {
  const services = [
    { img: "/assets/services/fade.PNG", title: "Signature Fade", desc: "Clean gradients. Razor sharp finish." },
    { img: "/assets/services/classic_cut.PNG", title: "Classic Cut", desc: "Timeless styles, modern execution." },
    { img: "/assets/services/beard_sculpting.PNG", title: "Beard Sculpting", desc: "Precision shaping & hot towel." },
  ];

  const barbers = [
    { id: 0, img: "/assets/barbers/360jeezy.jpg", name: "Skido | Mmarima Mma", specialty: "Master barber" },
    { id: 1, img: "/assets/barbers/360jeezy.jpg", name: "Newbie", specialty: "Fade Specialist" },
    { id: 2, img: "/assets/barbers/360jeezy.jpg", name: "Lynx | Kwame Dubai", specialty: "Master barber & Fade Specialist" }
  ]

  return (
    <>
      <AutoEmblaCarousel />
      <section id="down" className="bg-zinc-900 text-white py-24 px-6 md:px-20">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <Gem size={20} className=" text-gray-200 m-auto transition-all mb-2.5" />
          <h2 className="text-3xl md:text-5xl font-notoserif font-bold">
            Precision. Craft. Confidence.
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            Ace of Fades is a modern barbershop built on timeless technique.
            Every cut is intentional. Every client leaves sharp.
          </p>
        </div>
      </section>

      <section className="bg-zinc-900 py-24 px-6 md:px-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((s) => (
            <div
              key={s.title}
              className="backdrop-blur-md bg-zinc-700/50 shadow-sm  rounded-2xl p-8 text-white hover:bg-zinc-600/50 transition"
            >
              <Image
                src={s.img}
                alt={`Gallery image ${s.name}`}
                width={50}
                height={50}
                className="object-cover hover:scale-110 transition-transform rounded-full mb-4"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                priority
              />
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-white/60">{s.desc}</p>
            </div>

          ))}
        </div>
      </section>

      <section className="bg-zinc-950/50 py-24 px-6 md:px-20">
        <h2 className="text-center text-white text-4xl font-bold mb-12">
          Our Barbers
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {barbers.map((item) => (
            <div key={item.id} className="text-center text-white">
              {/* <div className="h-72 bg-zinc-800 rounded-2xl mb-4" /> */}
              <Image
                src={item.img}
                alt={`Gallery image ${item.name}`}
                width={400}
                height={300}
                className="object-cover hover:scale-110 transition-transform rounded-2xl mb-4"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                priority
              />
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-white/50 text-sm">{item.specialty}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-black to-zinc-800 py-24 text-center">
        <h2 className="text-white text-4xl font-bold mb-6">
          Ready for Your Cut?
        </h2>
        <div className=" flex justify-center items-center gap-2">
          <button
            href="/book"
            className="inline-block backdrop-blur-md bg-zinc-600/50 hover:bg-zinc-800/70 shadow-sm text-white px-10 py-2 rounded-full font-semibold hover:scale-105 transition hover:cursor-pointer"
          >
            Book Appointment
          </button>
          <a href="#top">
            <div className="p-2 backdrop-blur-md bg-zinc-600/50 shadow-sm rounded-full hover:bg-zinc-500/70 transition-all">
              <ChevronUp size={20} className="text-white" />
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
