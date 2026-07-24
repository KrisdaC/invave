import Image from "next/image";

export type ServiceItem = {
  id: string;
  label: string;
  icon: string;
};

export default function OurServices({ items }: { items: ServiceItem[] }) {
  return (
    <section className="w-full border-t-2 border-black bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1700px] px-8 lg:px-20">
        <h2 className="mb-16 text-center text-2xl font-semibold tracking-[0.3em] text-black lg:mb-20 lg:text-3xl">
          OUR SERVICES
        </h2>

        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {items.map((service) => (
            <div
              key={service.id}
              className="flex flex-col items-center gap-6 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center lg:h-20 lg:w-20">
                <Image
                  src={service.icon}
                  alt=""
                  width={80}
                  height={80}
                  className="h-full w-auto object-contain"
                />
              </div>
              <span className="text-sm font-bold tracking-[0.15em] text-black">
                {service.label.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
