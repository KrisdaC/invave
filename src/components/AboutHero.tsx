import Image from "next/image";

export default function AboutHero({ heroImage }: { heroImage: string }) {
  return (
    <section className="relative w-full bg-black">
      <Image
        src={heroImage}
        alt="About Invave"
        width={1920}
        height={640}
        priority
        className="h-auto w-full object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-3xl font-bold tracking-[0.2em] text-white sm:text-5xl lg:text-6xl">
          ABOUT US
        </h1>
      </div>
    </section>
  );
}
