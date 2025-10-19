const destinations = [
  {
    title: "Tirupati Balaji",
    subtitle: "Temple Darshan Tour",
    price: "₹2,500",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/5681920b88f3d924ff98641f5f2618aef7b29e2e?width=724",
    featured: true,
  },
  {
    title: "Srikalahasti",
    subtitle: "Spiritual Journey",
    price: "₹3,200",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/3b59dd4ba1358416f6cf6af0c6a0d33f9c162b70?width=724",
  },
  {
    title: "Horsley Hills",
    subtitle: "Hill Station Retreat",
    price: "₹4,500",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/fa3876643016a981d4d775eed784f4185f13552b?width=724",
  },
];

export default function PopularDestinations() {
  return (
    <section className="w-full px-[135px] py-16 bg-[#FAF8ED]">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-[#2D3134] font-['Inter'] text-[56px] font-semibold leading-[66px]">
            Popular
            <br />
            Destinations
          </h2>
        </div>
        <div className="flex gap-4">
          <button className="w-[54px] h-[54px] rounded-full border border-[#2D3134] flex items-center justify-center hover:bg-[#2D3134] hover:text-white transition-colors group">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 18L8 12L14 6"
                className="stroke-[#2D3134] group-hover:stroke-white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button className="w-[54px] h-[54px] rounded-full bg-[#2D3134] flex items-center justify-center hover:bg-[#F66F4D] transition-colors">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 6L16 12L10 18"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {destinations.map((destination, index) => (
          <div
            key={index}
            className="rounded-2xl border-2 border-white bg-[#FAF8ED] shadow-[0_24px_90px_0_rgba(192,188,161,0.22)] overflow-hidden group hover:shadow-[0_24px_90px_0_rgba(192,188,161,0.35)] transition-shadow"
          >
            <img
              src={destination.image}
              alt={destination.title}
              className="w-full h-[252px] object-cover rounded-2xl m-3"
            />
            <div className="p-6 pt-2">
              <h3 className="text-[#2D3134] text-2xl font-bold mb-2">
                {destination.title}
              </h3>
              <p className="text-[#5B5F62] text-sm mb-6">
                {destination.subtitle}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[#2D3134] text-2xl font-bold">
                    {destination.price}
                  </span>
                  <span className="text-[#5B5F62] text-base"> /Trip</span>
                </div>
                <button
                  className={`w-[100px] h-[37px] rounded-full ${destination.featured ? "bg-[#2D3134] text-white" : "border border-[#2D3134] text-[#2D3134]"} flex items-center justify-center text-sm hover:bg-[#F66F4D] hover:text-white hover:border-[#F66F4D] transition-colors`}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
