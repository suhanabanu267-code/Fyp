import { Routes, Route } from 'react-router-dom'
import BrowseVehicles from './pages/BrowseVehicles'
import './index.css'


const vehicles = [
  {
    name: '2021 Hyundai Creta SX',
    image:
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900',
    mileage: '38,000 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    price: 'NPR 42,50,000',
    seller: 'Suhana Motors',
    type: 'Verified seller',
  },
  {
    name: '2019 Suzuki Swift VXi',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900',
    mileage: '52,000 km',
    fuel: 'Petrol',
    transmission: 'Manual',
    price: 'NPR 22,00,000',
    seller: 'Prakash Shrestha',
    type: 'Individual owner',
  },
]

function HomePage()  {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F5F0]">

      {/* NAVIGATION */}
      <nav className="flex flex-wrap items-center justify-between gap-5 px-6 py-6 lg:px-[6%]">
        <a href="#" className="text-3xl font-bold tracking-tight">
          CARDEALS
        </a>

        <div className="flex flex-wrap items-center gap-7 text-sm text-gray-300">
          <a href="#vehicles" className="hover:text-[#D4AF37]">
            Browse vehicles
          </a>
          <a href="#exchange" className="hover:text-[#D4AF37]">
            AI Exchange
          </a>
          <a href="#finance" className="hover:text-[#D4AF37]">
            Finance
          </a>
          <a href="#about" className="hover:text-[#D4AF37]">
            About
          </a>
          <a href="#contact" className="hover:text-[#D4AF37]">
            Contact
          </a>
          <a href="#login" className="text-[#D4AF37]">
            Log in
          </a>
          <button className="bg-[#D4AF37] px-5 py-3 text-black hover:bg-[#F2D675]">
            Become a seller
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-[1600px] px-6 lg:px-[4.5%]">

        {/* HERO SECTION */}
        <section className="grid items-center gap-10 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:py-8">

          <div>
            <p className="mb-12 text-xs font-medium uppercase tracking-wide text-[#D4AF37]">
              Kathmandu's Multi-Seller Vehicle Marketplace
            </p>

            <h1 className="text-5xl font-semibold leading-tight tracking-tight lg:text-7xl">
              Your next drive.
              <br />
              A smarter deal.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
              Discover exceptional used vehicles. Understand your
              exchange value. Move forward with confidence.
            </p>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#vehicles"
                className="bg-[#D4AF37] px-9 py-4 font-medium text-black hover:bg-[#F2D675]"
              >
                Explore vehicles →
              </a>

              <a
                href="#exchange"
                className="border border-[#333333] bg-[#141414] px-9 py-4 hover:border-[#D4AF37]"
              >
                Value my vehicle
              </a>
            </div>

            <p className="mt-12 text-sm text-gray-500">
              Direct to seller&nbsp; / &nbsp;AI-assisted valuation&nbsp; /
              &nbsp;No VR headset
            </p>
          </div>

          {/* TEMPORARY VEHICLE IMAGE */}
          <div className="relative h-[350px] overflow-hidden rounded-2xl border border-[#292929] lg:h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1400"
              alt="Vehicle preview"
              className="h-full w-full object-cover"
            />

            <div className="absolute bottom-5 left-5 rounded-md bg-black/70 px-4 py-2 text-sm text-[#D4AF37]">
              Interactive 3D vehicle viewer – planned feature
            </div>
          </div>
        </section>

        {/* VEHICLE SEARCH */}
        <section className="mt-10 rounded-2xl bg-[#141414] p-7">
          <h2 className="mb-5 text-2xl font-semibold">
            A better journey starts here.
          </h2>

          <div className="grid gap-5 lg:grid-cols-4">
            <label className="text-sm text-gray-400">
              Make
              <select className="mt-3 w-full rounded-lg border border-[#333] bg-[#141414] p-4 text-white">
                <option>All makes</option>
                <option>Hyundai</option>
                <option>Suzuki</option>
                <option>Toyota</option>
                <option>Kia</option>
              </select>
            </label>

            <label className="text-sm text-gray-400">
              Body type
              <select className="mt-3 w-full rounded-lg border border-[#333] bg-[#141414] p-4 text-white">
                <option>All body types</option>
                <option>SUV</option>
                <option>Hatchback</option>
                <option>Sedan</option>
              </select>
            </label>

            <label className="text-sm text-gray-400">
              Budget
              <select className="mt-3 w-full rounded-lg border border-[#333] bg-[#141414] p-4 text-white">
                <option>Any budget</option>
                <option>Up to NPR 25 lakh</option>
                <option>Up to NPR 50 lakh</option>
                <option>Up to NPR 75 lakh</option>
              </select>
            </label>

            <div className="flex items-end">
              <a
                href="#vehicles"
                className="w-full rounded-lg bg-[#D4AF37] p-4 text-center font-medium text-black hover:bg-[#F2D675]"
              >
                Search vehicles →
              </a>
            </div>
          </div>
        </section>

        {/* FEATURED VEHICLES */}
        <section id="vehicles" className="py-20">
          <p className="text-xs uppercase tracking-wide text-[#D4AF37]">
            Selected for your next chapter
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-semibold lg:text-4xl">
              Discover your next drive
            </h2>
            <a href="#vehicles" className="text-[#D4AF37]">
              Explore all vehicles →
            </a>
          </div>

          <div className="mt-9 grid gap-7 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
              <article
                key={vehicle.name}
                className="overflow-hidden rounded-xl border border-[#303030] bg-[#141414]"
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-semibold">
                    {vehicle.name}
                  </h3>

                  <p className="mt-3 text-sm text-gray-400">
                    {vehicle.mileage} · {vehicle.fuel} · {vehicle.transmission}
                  </p>

                  <p className="mt-6 text-2xl font-semibold text-[#D4AF37]">
                    {vehicle.price}
                  </p>

                  <p className="mt-3 text-sm text-gray-400">
                    {vehicle.seller} / {vehicle.type}
                  </p>

                  <div className="mt-5 flex justify-between text-sm">
                    <span>Kathmandu</span>
                    <button className="hover:text-[#D4AF37]">
                      View details →
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <div className="flex flex-col justify-center rounded-xl bg-[#141414] p-8">
              <p className="text-xs text-[#D4AF37]">
                BEHIND EVERY LISTING
              </p>

              <h3 className="mt-12 text-3xl font-semibold leading-relaxed">
                A real seller.
                <br />
                A direct connection.
              </h3>

              <p className="mt-8 leading-relaxed text-gray-400">
                Showrooms. Dealers. Companies. Individual vehicle owners.
              </p>

              <p className="mt-6 leading-relaxed text-gray-400">
                Discover who you're buying from and keep every
                conversation direct.
              </p>

              <a href="#sellers" className="mt-10 text-[#D4AF37]">
                Meet our sellers →
              </a>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="about" className="py-12">
          <h2 className="text-3xl font-semibold lg:text-4xl">
            One marketplace. Every step connected.
          </h2>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {[
              {
                number: '01',
                title: 'Discover & compare',
                description:
                  'Find the right vehicle from showrooms, dealers, companies and individual owners.',
              },
              {
                number: '02',
                title: 'Understand your exchange',
                description:
                  'Add your vehicle details and photos for an indicative AI-assisted valuation.',
              },
              {
                number: '03',
                title: 'Deal directly. Plan clearly.',
                description:
                  'Receive a seller offer, see the difference and compare your monthly payments.',
              },
            ].map((item) => (
              <div key={item.number} className="rounded-xl bg-[#141414] p-7">
                <p className="text-xl font-semibold text-[#D4AF37]">
                  {item.number}
                </p>
                <h3 className="mt-6 text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-5 leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SELLER SECTION */}
        <section id="sellers" className="my-12 rounded-2xl bg-[#141414] p-8 lg:flex lg:items-center lg:justify-between lg:p-10">
          <div>
            <h2 className="text-3xl font-semibold">
              A marketplace. Not a single showroom.
            </h2>
            <p className="mt-5 text-gray-400">
              Meet the people behind the listings, including Suhana Motors
              and independent owners.
            </p>
          </div>
          <a href="#contact" className="mt-8 inline-block text-[#D4AF37] lg:mt-0">
            Meet our sellers →
          </a>
        </section>

        {/* EXCHANGE BANNER */}
        <section id="exchange" className="my-16 flex flex-col justify-between gap-8 rounded-2xl bg-[#141414] p-8 lg:flex-row lg:items-center lg:p-10">
          <div>
            <h2 className="text-3xl font-semibold lg:text-4xl">
              Your current car could be your next beginning.
            </h2>
            <p className="mt-6 text-lg text-gray-400">
              Explore a transparent exchange estimate — the seller makes
              the final offer.
            </p>
          </div>

          <button className="shrink-0 rounded-lg bg-[#D4AF37] px-8 py-5 text-black hover:bg-[#F2D675]">
            Start my exchange →
          </button>
        </section>

        {/* FOOTER */}
        <footer id="contact" className="mb-6 bg-[#141414] p-8 lg:p-10">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h2 className="text-3xl font-bold">CARDEALS</h2>
              <p className="mt-6 leading-relaxed text-gray-400">
                A smarter way to find your next drive.
                <br />
                Multi-seller marketplace · Kathmandu, Nepal
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Discover</h3>
              <p className="space-y-2 text-gray-400">
                Browse vehicles
                <br />
                Compare vehicles
                <br />
                Seller directory
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Explore</h3>
              <p className="space-y-2 text-gray-400">
                About CARDEALS
                <br />
                Contact & support
                <br />
                Become a seller
              </p>
            </div>
          </div>

          <div className="mt-20 border-t border-[#333] pt-6 text-sm text-gray-500">
            © 2026 CARDEALS / Privacy / Terms
            <p className="mt-3">
              Illustrative prototype — no payments or ownership transfers.
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/vehicles" element={<BrowseVehicles />} />
    </Routes>
  )
}
