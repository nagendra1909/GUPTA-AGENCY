export default function Newsletter() {
  return (
    <section className="w-full px-[135px] py-16">
      <div className="relative w-full h-[358px] rounded-[30px] bg-[#FFD482] overflow-hidden flex items-center justify-center">
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 1170 358"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M91.487 0C91.9225 1.80453 92.4455 3.6061 93.0539 5.40129C100.152 26.3456 118.954 46.5642 146.73 60.3437C202.216 87.8701 293.264 89.5173 396.159 19.7583C405.969 13.1074 415.817 6.51043 425.673 0H431.123C420.015 7.31067 408.907 14.7399 397.842 22.2414C294.237 92.4824 202.035 91.1296 145.396 63.0311C117.11 48.9982 97.6297 28.2481 90.2127 6.36427C89.4962 4.25033 88.8929 2.12715 88.4054 0H91.487Z"
            fill="#FAF8ED"
          />
          <path
            d="M111.499 358C108.61 342.468 103.49 326.248 96.3101 309.594C77.3476 265.607 44.0867 218.752 0 173.852V169.58C45.3585 215.35 79.6222 263.305 99.065 308.406C106.396 325.413 111.63 342.036 114.55 358H111.499Z"
            fill="#FAF8ED"
          />
        </svg>

        <div className="relative z-10 text-center">
          <h2 className="text-[#2D3134] font-['Inter'] text-[40px] font-bold leading-[40px] mb-4">
            Sign up to our newsletter
          </h2>
          <p className="text-[#5B5F62] text-base mb-8">
            Receive latest offers, special packages, and travel updates!
          </p>

          <div className="w-[450px] h-[60px] rounded-xl bg-white mx-auto flex items-center px-6 relative shadow-lg">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 outline-none text-[#5B5F62] text-sm placeholder:text-[#5B5F62]/40"
            />
            <button className="w-10 h-10 rounded-lg bg-[#F66F4D] flex items-center justify-center hover:bg-[#e55a3a] transition-colors shadow-lg">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.082 11.8821L8.0859 13.8812L17.3675 5.5213L10.0878 14.9716V19.3333L12.8177 15.8803L17.3675 17.6977L19.9154 2.25L4.082 11.8821Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
