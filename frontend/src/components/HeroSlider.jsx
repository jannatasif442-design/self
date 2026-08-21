import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowRight, Sparkles } from "lucide-react";

import snailEssence from "../assets/cosrx-snail-essence.png";
import snailCream from "../assets/cosrx-snail-cream.png";
import eyeCream from "../assets/cosrx-eye-cream.png";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

function HeroSlider() {
  return (
    <section className="w-full overflow-hidden">

      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        loop
        className="sbj-hero-swiper"
      >

        {/* =========================
            SLIDE 1
        ========================== */}

        <SwiperSlide>
          <div className="relative min-h-[620px] lg:min-h-[680px] bg-[#F8F3F1] overflow-hidden">

            <div className="absolute -top-32 -right-20 w-[420px] h-[420px] rounded-full bg-[#F2DDE1]" />

            <div className="absolute -bottom-56 -left-32 w-[500px] h-[500px] rounded-full bg-[#EBDDD8]" />

            <div className="relative z-10 min-h-[620px] lg:min-h-[680px] flex items-center">

              {/* LEFT */}
              <div
                className="w-full lg:w-1/2"
                style={{
                  paddingLeft: "clamp(40px, 8vw, 140px)",
                  paddingRight: "40px",
                }}
              >

                <p className="uppercase tracking-[0.3em] text-sm text-[#8C6F68] mb-5">
                  Welcome to SBJ
                </p>

                <h1 className="font-serif text-[52px] sm:text-[64px] lg:text-[76px] leading-[0.95] text-[#5D4843]">
                  Grand
                  <span className="block text-[#C98F9A]">
                    Opening
                  </span>
                </h1>

                <h2 className="mt-6 text-xl sm:text-2xl text-[#6E5A55]">
                  100% Authentic Products
                </h2>

                <p className="mt-5 max-w-[540px] text-sm sm:text-base leading-7 text-[#806F6A]">
                  Discover authentic Korean skincare and carefully selected
                  international beauty favourites, brought to you by
                  Skincare By Jannah.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">

                  <button className="flex items-center gap-2 bg-[#8C6F68] text-white px-7 py-3.5 rounded-full hover:bg-[#705650] transition">
                    Shop Now
                    <ArrowRight size={18} />
                  </button>

                  <button className="border border-[#8C6F68] text-[#8C6F68] px-7 py-3.5 rounded-full hover:bg-white transition">
                    Explore Collection
                  </button>

                </div>

              </div>


              {/* RIGHT DECORATION */}
              <div className="hidden lg:flex w-1/2 h-full items-center justify-center relative">

                <div className="relative w-[270px] h-[330px] bg-white rounded-[38px] shadow-2xl flex items-center justify-center rotate-[-4deg]">

                  <div className="absolute -top-[70px] w-[125px] h-[90px] border-[9px] border-[#B7837B] border-b-0 rounded-t-full" />

                  <div className="text-center">

                    <div className="text-5xl mb-4">
                      🛍️
                    </div>

                    <p className="font-serif text-4xl text-[#8C6F68]">
                      SBJ
                    </p>

                    <p className="mt-2 text-[10px] tracking-[0.25em] text-gray-400">
                      SKINCARE BY JANNAH
                    </p>

                  </div>

                </div>

                <div className="absolute right-[5%] bottom-[18%] w-[135px] h-[155px] bg-[#D9A7A9] rounded-2xl shadow-xl rotate-[7deg] flex items-center justify-center">

                  <div className="absolute -top-8 w-[65px] h-[50px] border-[6px] border-[#A87C7D] border-b-0 rounded-t-full" />

                  <span className="text-white font-serif text-2xl">
                    SBJ
                  </span>

                </div>

                <div className="absolute left-[5%] bottom-[20%] w-[125px] h-[105px] bg-[#E7C9B8] rounded-xl shadow-lg rotate-[-7deg]">

                  <div className="absolute left-1/2 top-0 -translate-x-1/2 w-5 h-full bg-[#C9948F]" />

                  <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-5 bg-[#C9948F]" />

                </div>

                <div className="absolute right-[12%] top-[22%] w-[58px] h-[110px] bg-white rounded-xl shadow-lg rotate-[8deg]">

                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-5 h-7 bg-[#B7837B] rounded-t-md" />

                </div>

                <Sparkles
                  className="absolute left-[15%] top-[32%] text-[#C98F9A]"
                  size={28}
                />

                <Sparkles
                  className="absolute right-[5%] bottom-[38%] text-[#C98F9A]"
                  size={22}
                />

              </div>

            </div>

          </div>
        </SwiperSlide>


        {/* =========================
            SLIDE 2 — COSRX
        ========================== */}

        <SwiperSlide>
          <div className="relative min-h-[620px] lg:min-h-[680px] bg-[#FFF8F6] overflow-hidden">

            <div className="min-h-[620px] lg:min-h-[680px] flex items-center">

              {/* LEFT TEXT */}
              <div
                className="w-full lg:w-[40%]"
                style={{
                  paddingLeft: "clamp(40px, 8vw, 120px)",
                  paddingRight: "30px",
                }}
              >

                <p className="uppercase tracking-[0.3em] text-sm text-[#A08078] mb-4">
                  Your Favourite Brand
                </p>

                <h1 className="text-6xl sm:text-7xl lg:text-[78px] font-bold text-[#292525] leading-none">
                  COSRX
                </h1>

                <p className="mt-5 text-2xl text-[#8C6F68]">
                  Repair. Hydrate. Glow.
                </p>

                <p className="mt-5 max-w-[500px] text-gray-500 leading-7">
                  Discover COSRX's most loved snail skincare essentials
                  for hydrated, healthy-looking skin.
                </p>

                <button className="mt-8 flex items-center gap-2 bg-[#292525] text-white px-7 py-3.5 rounded-full hover:bg-[#8C6F68] transition">
                  Shop COSRX
                  <ArrowRight size={18} />
                </button>

              </div>


              {/* RIGHT PRODUCTS */}
              <div className="hidden lg:flex w-[60%] h-[600px] items-center justify-center">

                <div className="flex items-center justify-center gap-3">

                  {/* ESSENCE */}
                  <div className="w-[190px] h-[440px] flex items-center justify-center">

                    <img
                      src={snailEssence}
                      alt="COSRX Advanced Snail 96 Mucin Power Essence"
                      className="w-full h-full object-contain"
                      style={{
                        transform: "scale(1.8)",
                      }}
                    />

                  </div>


                  {/* CREAM */}
                  <div className="w-[230px] h-[350px] flex items-center justify-center">

                    <img
                      src={snailCream}
                      alt="COSRX Advanced Snail 92 All In One Cream"
                      className="w-full h-full object-contain"
                      style={{
                        transform: "scale(1.8)",
                      }}
                    />

                  </div>


                  {/* EYE CREAM */}
                  <div className="w-[190px] h-[440px] flex items-center justify-center">

                    <img
                      src={eyeCream}
                      alt="COSRX Advanced Snail Peptide Eye Cream"
                      className="w-full h-full object-contain"
                      style={{
                        transform: "scale(1.8)",
                      }}
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>
        </SwiperSlide>


        {/* =========================
            SLIDE 3
        ========================== */}

        <SwiperSlide>
          <div className="min-h-[620px] lg:min-h-[680px] bg-[#F8F3F1] flex items-center justify-center text-center">

            <div className="max-w-4xl px-8">

              <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
                Stay Tuned
              </p>

              <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-serif text-[#5D4843]">

                More Brands

                <span className="block text-[#C98F9A]">
                  Coming Soon
                </span>

              </h1>

              <p className="mt-6 text-gray-600 text-lg">
                Your favourite Korean and international skincare brands
                are coming to SBJ.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3">

                {[
                  "COSRX",
                  "Beauty of Joseon",
                  "ANUA",
                  "SKIN1004",
                  "Round Lab",
                  "Purito",
                  "Torriden",
                  "Isntree",
                  "Laneige",
                  "Medicube",
                ].map((brand) => (
                  <span
                    key={brand}
                    className="px-5 py-2.5 bg-white rounded-full shadow-sm text-sm text-[#7B625C]"
                  >
                    {brand}
                  </span>
                ))}

              </div>

              <button className="mt-10 bg-[#8C6F68] text-white px-8 py-3.5 rounded-full hover:bg-[#705650] transition">
                Explore Brands
              </button>

            </div>

          </div>
        </SwiperSlide>

      </Swiper>

    </section>
  );
}

export default HeroSlider;