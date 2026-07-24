import Image from "next/image";

export default function Hero({ heroImage }: { heroImage: string }) {
  return (
    <section className="relative w-full bg-black">
      <Image
        src={heroImage}
        alt="Invave — Ride the Wave"
        width={1920}
        height={1080}
        priority
        className="h-auto w-full"
      />
    </section>
  );
}
