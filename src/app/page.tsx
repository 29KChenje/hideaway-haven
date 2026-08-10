import Link from "next/link";

export default function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="relative h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/hero.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
          <h1 className="text-6xl md:text-8xl font-bold">
            Hideaway <span className="text-yellow-500">Haven</span>
          </h1>

          <p className="mt-6 text-xl md:text-3xl">
            Luxury Guest House in Cape Town
          </p>

          <div className="flex gap-4 mt-10">
            <Link
              href="/booking"
              className="rounded-xl bg-yellow-500 px-10 py-4 text-xl font-bold text-black hover:bg-yellow-400"
            >
              Book Your Stay
            </Link>

            <a
              href="#rooms"
              className="rounded-xl border border-white px-10 py-4 text-xl hover:bg-white hover:text-black"
            >
              Explore Rooms
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 px-8 text-center bg-white">
        <h2 className="text-4xl font-bold mb-8">
          Welcome to Hideaway Haven
        </h2>

        <p className="max-w-4xl mx-auto text-lg leading-8 text-gray-700">
          Nestled in the heart of Cape Town, Hideaway Haven offers
          luxurious accommodation, breathtaking views, exceptional
          hospitality, and unforgettable experiences for both local
          and international guests.
        </p>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-8 py-20 px-8 bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-2xl font-bold mb-4">
            🏊 Swimming Pool
          </h3>

          <p>
            Relax in our beautiful outdoor swimming pool surrounded
            by lush gardens.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-2xl font-bold mb-4">
            🍽 Fine Dining
          </h3>

          <p>
            Enjoy delicious local and international cuisine prepared
            by our experienced chefs.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-2xl font-bold mb-4">
            🌊 Ocean Experiences
          </h3>

          <p>
            Explore Cape Town beaches, tours and nearby attractions.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          
          <h2 className="text-4xl font-bold text-center mb-12">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="p-8 shadow rounded-xl">
              <h3 className="text-2xl mb-4">
                🏠 Self Catering
              </h3>

              <p>
                Fully equipped kitchen facilities for independent stays.
              </p>
              
            </div>

            <div className="p-8 shadow rounded-xl">
              <h3 className="text-2xl mb-4">
                🔥 Braai Area
              </h3>
              
              <p>
                Enjoy traditional South African braai experiences.
              </p>
            </div>
            
            <div className="p-8 shadow rounded-xl">
              <h3 className="text-2xl mb-4">
                🏊 Swimming Pool
              </h3>

              <p>
                Relax by our luxurious outdoor pool.
              </p>
            </div>

            <div className="p-8 shadow rounded-xl">
              <h3 className="text-2xl mb-4">
                🚗 Airport Transfers
              </h3>

              <p>
                Convenient transfers to and from Cape Town International Airport.
              </p>
            </div>

            <div className="p-8 shadow rounded-xl">
              <h3 className="text-2xl mb-4">
                🧹 Cleaning Services
              </h3>

              <p>
                Daily housekeeping and laundry services.
              </p>
            </div>
            
            <div className="p-8 shadow rounded-xl">
              <h3 className="text-2xl mb-4">
                🔥 Fireplace
              </h3>
              
              <p>
                Cozy indoor fireplace perfect for winter evenings.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ROOMS PREVIEW */}
      <section id="rooms" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Rooms
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="shadow rounded-xl overflow-hidden">
            <img
              src="/room1.jpg"
              className="h-64 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold">
                Deluxe Suite
              </h3>

              <p className="my-4">
                Spacious luxury suite with private balcony.
              </p>
            </div>
          </div>

          <div className="shadow rounded-xl overflow-hidden">
            <img
              src="/room2.jpg"
              className="h-64 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold">
                Family Room
              </h3>

              <p className="my-4">
                Perfect for family vacations and longer stays.
              </p>
            </div>
          </div>

          <div className="shadow rounded-xl overflow-hidden">
            <img
              src="/room3.jpg"
              className="h-64 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold">
                Executive Suite
              </h3>

              <p className="my-4">
                Premium accommodation with luxury amenities.
              </p>
            </div>
          </div>

        </div>

        <div className="text-center mt-12">
          <Link
            href="/rooms"
            className="bg-yellow-500 px-8 py-4 rounded-lg font-bold"
          >
            View All Rooms
          </Link>
        </div>
      </section>

      {/* ATTRACTIONS */}
      <section className="py-20 px-8 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-10">
          Nearby Attractions
        </h2>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>🏔 Table Mountain</div>
          <div>🏖 Camps Bay Beach</div>
          <div>🦁 Safari Tours</div>
          <div>🦁 Lion's Head</div>
          <div>🍷 Cape Winelands</div>
          <div>🏖 Clifton Beaches</div>
          <div>🍷 Franschhoek Winelands</div>
          <div>🐧 Boulders Beach Penguins</div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 text-center bg-black text-white">
        <h2 className="text-5xl font-bold mb-6">
          Ready For Your Dream Stay?
        </h2>

        <Link
          href="/booking"
          className="bg-yellow-500 text-black px-10 py-5 rounded-xl text-xl font-bold"
        >
          Reserve Now
        </Link>
      </section>

    </main>
  );
}