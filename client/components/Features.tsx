export default function Features() {
  return (
    <section className="w-full px-[135px] py-16">
      <div className="flex items-center justify-between gap-16">
        <div className="relative w-[541px] h-[582px]">
          <div className="absolute left-0 top-[257px] w-[140px] h-[218px]">
            <div className="w-full h-full rounded-[14px] bg-white p-5 flex flex-col items-start justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FFECC9] to-[#FFD482] flex items-center justify-center mb-6">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M20 32.3088C20 32.3088 29.5 25.7426 29.5 17.5C29.5 12.2533 25.2467 8 20 8C14.7533 8 10.5 12.2533 10.5 17.5C10.5 25.6029 20 32.3088 20 32.3088ZM21.2546 16.0525L20 12.1912L18.7454 16.0525H14.6853L17.9699 18.439L16.7153 22.3004L20 19.9139L23.2847 22.3004L22.0301 18.439L25.3147 16.0525H21.2546Z"
                    fill="#2D3134"
                  />
                </svg>
              </div>
              <div className="text-[#F66F4D] font-['Poppins'] text-[30px] font-semibold leading-[30px]">
                25+
              </div>
              <div className="text-[#939597] font-['Inter'] text-[19px] leading-[30px] mt-2">
                Destinations
              </div>
            </div>
          </div>

          <div className="absolute left-[51px] top-0 w-[490px] h-[562px]">
            <div className="w-[245px] h-[245px] rounded-full bg-[#FFD482] absolute left-0 top-[72px] opacity-70"></div>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/78d2406e4784bdd1b5c08565713a934bb539c0b8?width=814"
              alt="Happy traveler with camera"
              className="absolute inset-0 w-full h-full object-cover rounded-[245px]"
            />
          </div>

          <div className="absolute right-0 bottom-[92px] w-[171px] h-[92px] rounded-[10px] bg-white shadow-[10px_14px_60px_-3px_rgba(174,165,115,0.08)] p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-[30px] h-[30px] rounded-md bg-gradient-to-br from-white to-transparent shadow-[0_7px_19px_-5px_rgba(146,99,0,0.11)] flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.0002 6.90936C10.3409 6.9229 9.7084 7.1729 9.21802 7.6138C8.72764 8.05469 8.41202 8.65712 8.32869 9.31127C8.24536 9.96542 8.39987 10.6277 8.76405 11.1775C9.12823 11.7273 9.67783 12.1278 10.3127 12.3062V19.9719C10.3127 20.1542 10.3851 20.3291 10.514 20.458C10.643 20.5869 10.8178 20.6594 11.0002 20.6594C11.1825 20.6594 11.3574 20.5869 11.4863 20.458C11.6152 20.3291 11.6877 20.1542 11.6877 19.9719V12.3062C12.3225 12.1278 12.8721 11.7273 13.2363 11.1775C13.6005 10.6277 13.755 9.96542 13.6717 9.31127C13.5883 8.65712 13.2727 8.05469 12.7823 7.6138C12.292 7.1729 11.6595 6.9229 11.0002 6.90936Z"
                    fill="#F66F4D"
                  />
                  <path
                    d="M15.9498 3.9531C15.8106 3.85958 15.6419 3.82022 15.4756 3.84241C15.3093 3.86461 15.1569 3.94683 15.047 4.0736C14.9372 4.20037 14.8774 4.36294 14.8791 4.53068C14.8808 4.69843 14.9437 4.85978 15.0561 4.98435C15.726 5.56518 16.2633 6.28321 16.6315 7.0898C16.9997 7.89639 17.1902 8.77269 17.1902 9.65935C17.1902 10.546 16.9997 11.4223 16.6315 12.2289C16.2633 13.0355 15.726 13.7535 15.0561 14.3343C14.9752 14.3886 14.9068 14.4595 14.8554 14.5422C14.804 14.6249 14.7707 14.7176 14.7579 14.8142C14.745 14.9107 14.7527 15.0089 14.7807 15.1022C14.8086 15.1955 14.856 15.2818 14.9198 15.3554C14.9836 15.429 15.0623 15.4882 15.1507 15.5291C15.239 15.57 15.3351 15.5916 15.4325 15.5926C15.5299 15.5935 15.6264 15.5738 15.7156 15.5347C15.8047 15.4955 15.8846 15.4379 15.9498 15.3656C16.766 14.6557 17.4205 13.779 17.8689 12.7946C18.3174 11.8102 18.5494 10.7411 18.5494 9.65935C18.5494 8.57762 18.3174 7.50848 17.8689 6.52409C17.4205 5.5397 16.766 4.66298 15.9498 3.9531ZM4.81232 9.65935C4.81196 8.77291 5.00206 7.89675 5.36977 7.09018C5.73747 6.2836 6.27418 5.56545 6.94357 4.98435C7.05593 4.85978 7.11887 4.69843 7.12053 4.53068C7.1222 4.36294 7.06247 4.20037 6.9526 4.0736C6.84274 3.94683 6.69031 3.86461 6.52403 3.84241C6.35775 3.82022 6.18909 3.85958 6.04982 3.9531C5.23361 4.66298 4.57918 5.5397 4.13072 6.52409C3.68226 7.50848 3.4502 8.57762 3.4502 9.65935C3.4502 10.7411 3.68226 11.8102 4.13072 12.7946C4.57918 13.779 5.23361 14.6557 6.04982 15.3656C6.18909 15.4591 6.35775 15.4985 6.52403 15.4763C6.69031 15.4541 6.84274 15.3719 6.9526 15.2451C7.06247 15.1183 7.1222 14.9558 7.12053 14.788C7.11887 14.6203 7.05593 14.4589 6.94357 14.3343C6.27418 13.7532 5.73747 13.0351 5.36977 12.2285C5.00206 11.4219 4.81196 10.5458 4.81232 9.65935Z"
                    fill="#F66F4D"
                  />
                </svg>
              </div>
            </div>
            <div className="text-[#2D3134] font-['Poppins'] text-[28px] font-semibold leading-[30px]">
              1000+
            </div>
            <div className="text-[#5B5F62] font-['Poppins'] text-xs">
              Happy Customers
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="text-[#F66F4D] font-['Inter'] text-xl font-semibold tracking-[4px] mb-6">
            Our Experience
          </div>
          <h2 className="text-[#2D3134] font-['Inter'] text-[56px] font-semibold leading-[66px] mb-6">
            Your Journey Starts Here
          </h2>
          <p className="text-[#5B5F62] text-base leading-[26px] mb-12 max-w-[467px]">
            We are experienced in providing comfortable and reliable
            transportation in Tirupati and surrounding areas. From temple visits
            to hill station tours, our fleet of cars and tempos ensures your
            journey is smooth and memorable.
          </p>

          <div className="grid grid-cols-3 gap-4">
            <div className="w-[166px] h-[178px] rounded-[14px] bg-white/70 p-6">
              <div className="text-[#F66F4D] font-['Inter'] text-[46px] font-semibold leading-[46px] mb-4">
                15+
              </div>
              <div className="text-[#939597] font-['Inter'] text-[21px] leading-[29px]">
                Years Of Experience
              </div>
            </div>
            <div className="w-[166px] h-[178px] rounded-[14px] bg-white/70 p-6">
              <div className="text-[#F66F4D] font-['Inter'] text-[46px] font-semibold leading-[46px] mb-4">
                8K+
              </div>
              <div className="text-[#939597] font-['Inter'] text-[21px] leading-[29px]">
                Happy Journeys
              </div>
            </div>
            <div className="w-[166px] h-[178px] rounded-[14px] bg-white/70 p-6">
              <div className="text-[#F66F4D] font-['Inter'] text-[46px] font-semibold leading-[46px] mb-4">
                12+
              </div>
              <div className="text-[#939597] font-['Inter'] text-[21px] leading-[29px]">
                Awards Winning
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
