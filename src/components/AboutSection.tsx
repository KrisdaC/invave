import Image from "next/image";

export default function AboutSection({
  sectionImage,
  text,
}: {
  sectionImage: string;
  text: string;
}) {
  return (
    <section className="w-full bg-black py-20 lg:py-28">
      <div className="mx-auto max-w-[1700px] px-8 lg:px-20">
        <h2 className="mb-12 text-center text-2xl font-semibold tracking-[0.3em] text-white lg:mb-16 lg:text-3xl">
          ABOUT US
        </h2>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={sectionImage}
              alt="Behind the scenes"
              fill
              className="object-cover"
            />
          </div>
          <p className="whitespace-pre-line text-base leading-relaxed text-white/80 lg:text-lg">
            {text}
          </p>
        </div>
      </div>
    </section>
  );
}
