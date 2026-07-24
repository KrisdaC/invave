import PostCard from "@/components/PostCard";

export type WorkItem = {
  id: string;
  title: string;
  poster: string;
  videoProvider: string;
  videoId: string;
};

export default function OurWork({ items }: { items: WorkItem[] }) {
  return (
    <section className="w-full bg-black py-20 lg:py-28">
      <div className="mx-auto max-w-[1700px] px-8 lg:px-20">
        <h2 className="mb-12 text-center text-2xl font-semibold tracking-[0.3em] text-white lg:mb-16 lg:text-3xl">
          OUR WORK
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((item) => (
            <PostCard
              key={item.id}
              title={item.title}
              poster={item.poster}
              videoProvider={item.videoProvider}
              videoId={item.videoId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
