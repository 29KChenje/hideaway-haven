import Image from "next/image";

const images = [
  "/room1.jpg",
  "/room2.jpg",
  "/room3.jpg",
  "/pool.jpg",
];

export default function Gallery() {
  return (
    <section className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center mb-10">
        Our Gallery
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-8">
        {images.map((img, index) => (
          <Image
            key={index}
            src={img}
            alt="Gallery"
            width={600}
            height={400}
            className="rounded-xl shadow-lg"
          />
        ))}
      </div>
    </section>
  );
}