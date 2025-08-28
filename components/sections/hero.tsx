import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-start text-white">
      {/* Background image */}
      <Image
        src="/banner3.jpg"
        alt="Hero background"
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 -z-10" />

      {/* Content */}
      <div className="max-w-2xl px-6 pl-8 sm:pl-16 md:pl-24 lg:pl-32 xl:pl-40 2xl:pl-48 text-left">
        <p className="text-base sm:text-lg text-gray-200 mb-8">
          THE #1 INTERIOR DESIGN SERVICE
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Designing your
        </h1>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Dream Home Just
        </h1>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Became a reality
        </h1>
        <Link
          href="/contact"
          className="inline-block rounded-full bg-amber-700 px-6 py-3 text-white font-medium hover:bg-amber-800 transition"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
