export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section
        className="h-screen flex flex-col justify-center items-center text-center px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/60 p-10 rounded-xl">
          <h1 className="text-6xl font-bold text-white">
            Hideaway <span className="text-yellow-500">Haven</span>
          </h1>

          <p className="text-white mt-6 text-xl">
            Luxury Guest House in Cape Town
          </p>

          <button className="mt-8 bg-yellow-500 px-8 py-4 rounded-lg text-black font-bold">
            Book Your Stay
          </button>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-10 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Welcome to Hideaway Haven
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600">
          Discover luxury accommodation in the heart of Cape Town.
          Enjoy elegant rooms, exceptional hospitality and a peaceful
          atmosphere perfect for business and leisure travelers.
        </p>
      </section>

    </main>
  );
}