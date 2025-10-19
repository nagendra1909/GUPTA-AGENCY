const vehicles = [
  {
    name: "Sedan Cars",
    capacity: "4 Seater",
    price: "₹12/km",
    features: ["AC", "Music System", "GPS Tracking"],
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/ca5d23443f102ae5fcfaf436e3bb21c83ebd4a53?width=540",
  },
  {
    name: "SUV/Innova",
    capacity: "6-7 Seater",
    price: "₹18/km",
    features: ["AC", "Spacious", "Luggage Space"],
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/acd8f58a6ea6e7366ad56f53b158fc9bdf0361b2?width=740",
  },
  {
    name: "Tempo Traveller",
    capacity: "12-17 Seater",
    price: "₹25/km",
    features: ["AC", "Pushback Seats", "Entertainment"],
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/95b3b56f0d47b47ffb0cd72fcc0b320f83635745?width=940",
  },
];

export default function VehicleFleet() {
  return (
    <section className="w-full px-[135px] py-16 bg-[#FAF8ED]">
      <div className="text-center mb-12">
        <h2 className="text-[#2D3134] font-['Inter'] text-[56px] font-semibold leading-[66px] mb-4">
          Our Vehicle Fleet
        </h2>
        <p className="text-[#5B5F62] text-base max-w-2xl mx-auto">
          Choose from our wide range of well-maintained vehicles for your
          journey. All vehicles come with experienced drivers and flexible
          pricing.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 mb-8">
        {vehicles.map((vehicle, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="bg-[#F66F4D]/10 rounded-xl p-4 mb-4 h-40 flex items-center justify-center">
              <div className="text-6xl">🚗</div>
            </div>
            <h3 className="text-[#2D3134] text-2xl font-bold mb-2">
              {vehicle.name}
            </h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-[#F66F4D] text-3xl font-bold">
                {vehicle.price}
              </span>
              <span className="text-[#5B5F62] text-sm">+ Driver Allowance</span>
            </div>
            <div className="bg-[#FFD482]/20 rounded-lg px-3 py-2 mb-4 inline-block">
              <span className="text-[#2D3134] font-medium">
                {vehicle.capacity}
              </span>
            </div>
            <ul className="space-y-2 mb-6">
              {vehicle.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-[#5B5F62]"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="10"
                      cy="10"
                      r="10"
                      fill="#F66F4D"
                      fillOpacity="0.1"
                    />
                    <path
                      d="M6 10L9 13L14 7"
                      stroke="#F66F4D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-full bg-[#F66F4D] text-white font-medium hover:bg-[#e55a3a] transition-colors">
              Book Now
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-[#2D3134] text-2xl font-bold mb-4">
              Special Packages
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-[#2D3134] font-medium">
                  Tirupati One Day Package
                </span>
                <span className="text-[#F66F4D] font-bold">₹3,500</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-[#2D3134] font-medium">
                  Tirupati + Srikalahasti
                </span>
                <span className="text-[#F66F4D] font-bold">₹5,000</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-[#2D3134] font-medium">
                  3 Days Andhra Tour
                </span>
                <span className="text-[#F66F4D] font-bold">₹15,000</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-[#2D3134] text-2xl font-bold mb-4">
              Why Choose Us?
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0 mt-1"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="12"
                    fill="#F66F4D"
                    fillOpacity="0.1"
                  />
                  <path
                    d="M8 12L11 15L16 9"
                    stroke="#F66F4D"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[#5B5F62]">
                  Experienced & verified drivers
                </span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0 mt-1"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="12"
                    fill="#F66F4D"
                    fillOpacity="0.1"
                  />
                  <path
                    d="M8 12L11 15L16 9"
                    stroke="#F66F4D"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[#5B5F62]">
                  Well-maintained & clean vehicles
                </span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0 mt-1"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="12"
                    fill="#F66F4D"
                    fillOpacity="0.1"
                  />
                  <path
                    d="M8 12L11 15L16 9"
                    stroke="#F66F4D"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[#5B5F62]">24/7 customer support</span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0 mt-1"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="12"
                    fill="#F66F4D"
                    fillOpacity="0.1"
                  />
                  <path
                    d="M8 12L11 15L16 9"
                    stroke="#F66F4D"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[#5B5F62]">
                  Transparent pricing with no hidden charges
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
