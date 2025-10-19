export default function Hero() {
  return (
    <section className="w-full px-[135px] pt-[76px] pb-[100px] relative">
      <div className="flex items-start justify-between">
        <div className="w-[577px] relative">
          <h1 className="font-['Sen'] text-[84px] font-bold leading-[86px] text-[#2D3134] mb-6">
            Discover Tirupati & Beyond
          </h1>
          <p className="text-[#5B5F62] text-lg leading-7 mb-12">
            Experience divine journeys with Ishanka Travels. From temple visits
            to scenic tours, we provide comfortable cars and tempos at the best
            prices in Tirupati.
          </p>

          <div className="w-[500px] h-[76px] rounded-[38px] bg-white shadow-[0_28px_56px_-6px_rgba(246,111,77,0.05)] flex items-center justify-between px-7 relative">
            <div className="flex-1">
              <div className="text-[#2D3134] text-lg font-medium mb-2">
                Where
              </div>
              <div className="text-[#9498A4] text-xs">
                Tirupati, Andhra Pradesh
              </div>
            </div>

            <div className="w-px h-10 bg-[#EAEAEB]"></div>

            <div className="flex-1 px-8">
              <div className="text-[#2D3134] text-lg font-medium mb-2">
                Date
              </div>
              <div className="text-[#9498A4] text-xs flex items-center gap-2">
                Select your date
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M3.13101 0.118969C3.05483 0.0427971 2.95149 0 2.84375 0C2.73601 0 2.63267 0.0427971 2.55649 0.118969C2.4803 0.19519 2.4375 0.298489 2.4375 0.40625V0.8125H1.625C1.19402 0.8125 0.7807 0.983688 0.47595 1.28848C0.171207 1.59321 0 2.0065 0 2.4375V11.375C0 11.806 0.171207 12.2193 0.47595 12.524C0.7807 12.8288 1.19402 13 1.625 13H11.375C11.806 13 12.2193 12.8288 12.524 12.524C12.8288 12.2193 13 11.806 13 11.375V2.4375C13 2.0065 12.8288 1.59321 12.524 1.28848C12.2193 0.983688 11.806 0.8125 11.375 0.8125H10.5625V0.40625C10.5625 0.298489 10.5197 0.19519 10.4435 0.118969C10.3673 0.0427971 10.264 0 10.1562 0C10.0485 0 9.94517 0.0427971 9.86899 0.118969C9.7928 0.19519 9.75 0.298489 9.75 0.40625V0.8125H3.25V0.40625C3.25 0.298489 3.2072 0.19519 3.13101 0.118969ZM0.8125 11.375V3.25H12.1875V11.375C12.1875 11.5905 12.1019 11.7972 11.9495 11.9495C11.7971 12.1019 11.5905 12.1875 11.375 12.1875H1.625C1.40951 12.1875 1.20285 12.1019 1.05048 11.9495C0.8981 11.7972 0.8125 11.5905 0.8125 11.375Z"
                    fill="#F66F4D"
                  />
                </svg>
              </div>
            </div>

            <button className="w-[54px] h-[54px] rounded-full bg-[#F66F4D] flex items-center justify-center hover:bg-[#e55a3a] transition-colors">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.692 19.839C15.7428 19.839 19.8372 15.7446 19.8372 10.6939C19.8372 5.64312 15.7428 1.54874 10.692 1.54874C5.64128 1.54874 1.54688 5.64312 1.54688 10.6939C1.54688 15.7446 5.64128 19.839 10.692 19.839Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17.1593 17.1609L22.4504 22.452"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative w-[534px] h-[555px]">
          <div className="absolute right-0 top-0 w-[469px] h-[555px]">
            <div className="absolute inset-0 rounded-full bg-[#FFD482]"></div>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/78d2406e4784bdd1b5c08565713a934bb539c0b8?width=814"
              alt="Happy traveler"
              className="absolute inset-0 w-full h-full object-cover rounded-full"
            />
          </div>

          <div className="absolute left-0 bottom-[186px] w-[149px] h-[160px] z-10">
            <div className="w-[133px] h-[146px] rounded-[10px] bg-white shadow-[0_14px_24px_-10px_rgba(226,154,53,0.20)]">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/07678c7198338afe52a63dd6b796d6767bb298e8?width=267"
                alt="Temple tour"
                className="w-full h-[89px] rounded-t-[10px] object-cover"
              />
              <div className="p-4">
                <p className="text-[#2D3134] text-xs font-medium">
                  Tirupati Darshan
                </p>
              </div>
              <div className="absolute top-10 right-3 bg-white rounded-[5px] px-2 py-1 flex items-center gap-1">
                <svg
                  width="10"
                  height="12"
                  viewBox="0 0 10 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.90117 5.68373C9.90117 5.02787 9.77341 4.37844 9.52518 3.7725C9.27696 3.16657 8.91312 2.616 8.45446 2.15224C7.99579 1.68848 7.45128 1.32061 6.852 1.06962C6.25273 0.818634 5.61043 0.689453 4.96178 0.689453C4.31313 0.689453 3.67083 0.818634 3.07155 1.06962C2.47228 1.32061 1.92776 1.68848 1.4691 2.15224C1.01043 2.616 0.646601 3.16657 0.398374 3.7725C0.150146 4.37844 0.0223846 5.02787 0.0223846 5.68373C0.0223846 6.67331 0.311692 7.59368 0.802103 8.36994H0.796458C2.46174 11.0062 4.96178 12.7635 4.96178 12.7635L9.1271 8.36994H9.12216C9.6305 7.56826 9.90085 6.63602 9.90117 5.68373ZM4.96178 7.82413C4.40035 7.82413 3.86191 7.59863 3.46492 7.19722C3.06792 6.79582 2.8449 6.2514 2.8449 5.68373C2.8449 5.11606 3.06792 4.57164 3.46492 4.17023C3.86191 3.76883 4.40035 3.54332 4.96178 3.54332C5.52321 3.54332 6.06165 3.76883 6.45864 4.17023C6.85563 4.57164 7.07866 5.11606 7.07866 5.68373C7.07866 6.2514 6.85563 6.79582 6.45864 7.19722C6.06165 7.59863 5.52321 7.82413 4.96178 7.82413Z"
                    fill="#2D3134"
                  />
                </svg>
                <span className="text-[#2D3134] text-[10px] font-medium">
                  Tirupati
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
