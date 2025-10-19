const categories = [
  {
    name: "Temple Tours",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/da9c7337fcb914c81b3f357aacc6031aadd1d641?width=340",
  },
  {
    name: "Hill Stations",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/3cd6ba1057af404843305b61cd17b2b096e6fc1f?width=340",
  },
  {
    name: "Beaches",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/73ff9a46071f2cf7a687c051496094b1cdb72c9e?width=340",
  },
  {
    name: "Heritage",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/95b3b56f0d47b47ffb0cd72fcc0b320f83635745?width=940",
  },
  {
    name: "Waterfalls",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/3696bb5bb1d5206f270c2b40ab3dacea3db4dee4?width=340",
  },
  {
    name: "Wildlife",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/25a8b3a4a6dcf40d5aa5c93dac0f5d50f7d7fe25?width=340",
  },
];

export default function Categories() {
  return (
    <section className="w-full px-[135px] py-16">
      <div className="flex items-start justify-between mb-12">
        <div>
          <h2 className="text-[#2D3134] font-['Inter'] text-[56px] font-semibold leading-[48px] mb-4">
            Categories
          </h2>
          <p className="text-[#5B5F62] text-base max-w-md">
            Here are lots of interesting destinations to visit, but don't be
            confused—they're already grouped by category.
          </p>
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

      <div className="grid grid-cols-6 gap-[30px]">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex flex-col items-center group cursor-pointer"
          >
            <div className="w-[170px] h-[230px] rounded-[85px] overflow-hidden mb-4 relative hover:scale-105 transition-transform">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              {index === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-semibold text-xl">
                    Visit
                  </span>
                </div>
              )}
            </div>
            <span className="text-[#2D3134] text-[26px] font-medium text-center">
              {category.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
