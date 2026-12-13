
const vehicles = [
    {
      id: 1,
      name: 'Hyundai Creta SX',
      year: 2021,
      price: 'NPR 42,50,000',
      mileage: '38,000 km',
      fuel: 'Petrol',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900',
    },
    {
      id: 2,
      name: 'Suzuki Swift VXi',
      year: 2019,
      price: 'NPR 22,00,000',
      mileage: '52,000 km',
      fuel: 'Petrol',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900',
    },
  ]
  
  export default function BrowseVehicles() {
    return (
      <div className="min-h-screen bg-[#0B0B0B] px-6 py-12 text-[#F5F5F0] lg:px-16">
  
        <p className="text-sm uppercase tracking-widest text-[#D4AF37]">
          CARDEALS Marketplace
        </p>
  
        <h1 className="mt-4 text-4xl font-bold">
          Find Your Next Vehicle
        </h1>
  
        <p className="mt-4 text-gray-400">
          Explore used vehicles from showrooms, dealers and individual owners.
        </p>
  
        <div className="mt-10 grid gap-4 rounded-xl bg-[#141414] p-6 md:grid-cols-4">
  
          <select className="rounded-lg border border-[#333] bg-[#1A1A1A] p-4">
            <option>All Makes</option>
            <option>Hyundai</option>
            <option>Suzuki</option>
            <option>Toyota</option>
          </select>
  
          <select className="rounded-lg border border-[#333] bg-[#1A1A1A] p-4">
            <option>All Body Types</option>
            <option>SUV</option>
            <option>Hatchback</option>
            <option>Sedan</option>
          </select>
  
          <select className="rounded-lg border border-[#333] bg-[#1A1A1A] p-4">
            <option>Any Budget</option>
            <option>Under 25 Lakh</option>
            <option>25–50 Lakh</option>
          </select>
  
          <button className="rounded-lg bg-[#D4AF37] p-4 font-semibold text-black">
            Apply Filters
          </button>
        </div>
  
        <div className="mt-12 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Available Vehicles</h2>
          <span className="text-sm text-gray-400">
            {vehicles.length} sample listings
          </span>
        </div>
  
        <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
  
          {vehicles.map((vehicle) => (
            <article
              key={vehicle.id}
              className="overflow-hidden rounded-xl border border-[#333] bg-[#141414]"
            >
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="h-64 w-full object-cover"
              />
  
              <div className="p-6">
                <p className="text-sm text-[#D4AF37]">{vehicle.year}</p>
  
                <h3 className="mt-2 text-xl font-semibold">
                  {vehicle.name}
                </h3>
  
                <p className="mt-3 text-sm text-gray-400">
                  {vehicle.mileage} · {vehicle.fuel}
                </p>
  
                <p className="mt-5 text-2xl font-bold text-[#D4AF37]">
                  {vehicle.price}
                </p>
  
                <button className="mt-6 w-full rounded-lg border border-[#D4AF37] py-3 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">
                  View Details →
                </button>
              </div>
            </article>
          ))}
  
        </div>
      </div>
    )
  }
  