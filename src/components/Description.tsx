export default function Description({ text }: { text: string }) {
  return (
    <section className="w-full bg-[#141519] py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1700px] grid-cols-1 items-center gap-8 px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-20">
        <h2 className="text-3xl font-extrabold tracking-[0.15em] text-white lg:text-4xl">
          DESCRIPTION
        </h2>
        <p className="max-w-2xl text-lg leading-relaxed text-white/50 lg:text-xl">
          {text}
        </p>
      </div>
    </section>
  );
}
