"use client"

import Image from "next/image"

export default function AnimatedBackground() {
  const images = [
    { id: 1, delay: "delay-[0s]", rotation: "-rotate-6", scale: "scale-95" },
    { id: 2, delay: "delay-[0.1s]", rotation: "rotate-3", scale: "scale-100" },
    { id: 3, delay: "delay-[0.2s]", rotation: "-rotate-4", scale: "scale-90" },
    { id: 4, delay: "delay-[0.3s]", rotation: "rotate-2", scale: "scale-98" },
    { id: 5, delay: "delay-[0.4s]", rotation: "-rotate-5", scale: "scale-92" },
    { id: 6, delay: "delay-[0.5s]", rotation: "rotate-4", scale: "scale-96" },
    { id: 7, delay: "delay-[0.6s]", rotation: "-rotate-3", scale: "scale-94" },
    { id: 8, delay: "delay-[0.7s]", rotation: "rotate-5", scale: "scale-97" },
  ]

  return (
    <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary pointer-events-none">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-primary/40" />

      {/* Tilted image cards */}
      <div className="absolute inset-0">
        {images.map((img, idx) => (
          <div
            key={img.id}
            className={`absolute ${img.delay} animate-fade-in-scale`}
            style={{
              left: `${(idx % 4) * 25 + 10}%`,
              top: `${Math.floor(idx / 4) * 45 + 15}%`,
              width: "180px",
              height: "220px",
            }}
          >
            <div
              className={`relative w-full h-full rounded-2xl shadow-2xl overflow-hidden ${img.rotation} ${img.scale} transition-transform hover:scale-105 duration-300`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 z-10" />
              <Image
                src={`/placeholder.svg?height=220&width=180&query=volunteer plastic cleanup Ivory Coast waste collection environmental`}
                alt={`BLUE volunteer ${img.id}`}
                fill
                className="object-cover"
                quality={75}
                priority={idx < 4}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/50 to-transparent" />
    </div>
  )
}
