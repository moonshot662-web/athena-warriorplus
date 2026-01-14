import Image from "next/image"

export function PerformanceImageSection() {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <Image
            src="/images/athena-performance-hologram.jpg"
            alt="Athena Spot Engine - Trading software interface visualization"
            width={1024}
            height={1024}
            className="w-full h-auto"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  )
}
