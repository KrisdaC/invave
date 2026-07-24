import Image from "next/image";

export default function PostThumbnail({
  title,
  poster,
}: {
  title: string;
  poster: string;
}) {
  return (
    <div className="group relative aspect-video w-full overflow-hidden bg-black">
      <Image
        src={poster}
        alt={title}
        fill
        className="object-cover transition-opacity group-hover:opacity-90"
      />
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[16%] w-[16%] -translate-x-1/2 -translate-y-1/2"
      >
        <polygon
          points="30,18 82,50 30,82"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
