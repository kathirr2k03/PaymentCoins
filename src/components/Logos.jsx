import React from "react";
import Slider from "react-slick";
import imgOne from "../assets/marquee-section-image/Jetcraft.webp";
import imgTwo from "../assets/marquee-section-image/Overstock.webp";
import imgThree from "../assets/marquee-section-image/Praxis.webp";
import imgFour from "../assets/marquee-section-image/Nsus.webp";
import imgFive from "../assets/marquee-section-image/Betconstruct.webp";
import imgSix from "../assets/marquee-section-image/Digitain.webp";
import imgSeven from "../assets/marquee-section-image/Mondogaming.webp";
import imgEight from "../assets/marquee-section-image/Liongaming.webp";
import imgNine from "../assets/marquee-section-image/Upgaming.webp";
import imgTen from "../assets/marquee-section-image/NuxGame.webp";
import leftArrow from "../assets/marquee-section-image/arrow-left-white.e8ab5a2a.svg";
import rightArrow from "../assets/marquee-section-image/arrow-right-white.ef52ec78.svg";

// Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 transform -translate-y-1/2 z-10 cursor-pointer
               right-2 sm:right-0 md:right-0 lg:right-[-20px] xl:right-[-40px]"
    onClick={onClick}
  >
    <img src={rightArrow} alt="Next" className="h-10 w-10" />
  </div>
);

// Custom Previous Arrow
const PrevArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 transform -translate-y-1/2 z-10 cursor-pointer
               left-2 sm:left-0 md:left-0 lg:left-[-20px] xl:left-[-40px]"
    onClick={onClick}
  >
    <img src={leftArrow} alt="Prev" className="h-10 w-10" />
  </div>
);

export default function Logos() {
  const images = [
    imgOne, imgTwo, imgThree, imgFour, imgFive,
    imgSix, imgSeven, imgEight, imgNine, imgTen,
  ];

  const settings = {
    infinite: true,
    speed: 300,
    slidesToShow: 5,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3, slidesToScroll: 1 } },
      { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 1, slidesToScroll: 1 } },
      { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } },
      { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1 } },
      { breakpoint: 80, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <section className="bg-[#070D1A] py-20 xl:pb-20 sm:py-20 md:py-30 lg:py-30 xl:py-50">

      {/* Stats Section */}
      <div className="bg-[#070D1A] flex flex-col xl:flex-row items-center justify-center text-white gap-6 lg:gap-13">

        {/* 14+ Years */}
        <div className="text-center xl:text-left">
          <p className="text-7xl md:text-8xl xl:text-[84px] font-bold">
            14<span className="pl-2 text-7xl md:text-8xl xl:text-[90px] font-thin">+</span>
          </p>
          <p className="mt-2 sm:mt-7 md:mt-0 lg:mt-0 text-1xl md:text-[12px] lg:text-[17px] font-bold">
            <span className="block md:hidden xl:hidden">YEARS OF EXPERTISE <br /> IN CRYPTOPROCESSING</span>
            <span className="hidden md:inline lg:inline xl:hidden">YEARS OF EXPERTISE IN CRYPTOPROCESSING</span>
            <span className="hidden xl:inline">YEARS OF EXPERTISE <br /> IN CRYPTOPROCESSING</span>
          </p>
        </div>

        <div className="hidden xl:block h-40 border-l border-gray-400"></div>

        {/* 250+ Merchants */}
        <div className="text-center xl:text-left">
          <p className="text-7xl md:text-8xl xl:text-[84px] font-bold">
            250K<span className="pl-2 text-7xl md:text-8xl xl:text-[90px] font-thin">+</span>
          </p>
          <p className="mt-2 sm:mt-7 md:mt-0 lg:mt-0 text-1xl md:text-[12px] lg:text-[17px] font-bold">
            <span className="block md:hidden xl:hidden">MERCHANTS ACROSS <br /> THE GLOBE</span>
            <span className="hidden md:inline lg:inline xl:hidden">MERCHANTS ACROSS THE GLOBE</span>
            <span className="hidden xl:inline">MERCHANTS ACROSS <br /> THE GLOBE</span>
          </p>
        </div>

        <div className="hidden xl:block h-40 border-l border-gray-400"></div>

        {/* 1M+ Users */}
        <div className="text-center xl:text-left">
          <p className="text-7xl md:text-8xl xl:text-[84px] font-bold">
            1M<span className="pl-2 text-7xl md:text-8xl xl:text-[90px] font-thin">+</span>
          </p>
          <p className="mt-2 sm:mt-7 md:mt-0 lg:mt-0 text-1xl md:text-[12px] lg:text-[17px] font-bold">
            <span className="block md:hidden xl:hidden">CRYPTO WALLET <br /> USERS</span>
            <span className="hidden md:inline lg:inline xl:hidden">CRYPTO WALLET USERS</span>
            <span className="hidden xl:inline">CRYPTO WALLET <br /> USERS</span>
          </p>
        </div>

        <div className="hidden xl:block h-40 border-l border-gray-400"></div>

        {/* $50B+ Volume */}
        <div className="text-center xl:text-left">
          <p className="text-7xl md:text-8xl xl:text-[84px] font-bold">
            $50B<span className="pl-2 text-7xl md:text-8xl xl:text-[90px] font-thin">+</span>
          </p>
          <p className="mt-2 sm:mt-7 md:mt-0 lg:mt-0 text-1xl md:text-[12px] lg:text-[17px] font-bold">
            <span className="block md:hidden xl:hidden">TRANSACTION VOLUME <br /> PROCESSED</span>
            <span className="hidden md:inline lg:inline xl:hidden">TRANSACTION VOLUME PROCESSED</span>
            <span className="hidden xl:inline">TRANSACTION VOLUME <br /> PROCESSED</span>
          </p>
        </div>
      </div>

      {/* Trusted By Companies */}
      <h2 className="text-white text-center font-thin my-10 
                     text-3xl px-20 leading-normal xl:text-4xl xl:leading-normal
                     lg:text-4xl lg:leading-normal
                     md:text-4xl md:leading-normal
                     sm:text-3xl sm:leading-snug sm:px-4">
        TRUSTED BY THOUSANDS OF COMPANIES
      </h2>

      {/* Logos Slider */}
      <div className="relative px-5 xl:px-40 lg:px-20 md:px-10 sm:px-5 lg:max-w-[1500px] xl:mx-auto">
        <Slider {...settings}>
          {images.map((img, idx) => (
            <div key={idx} className="px-4 carousel-img-div">
              <img src={img} alt={`logo-${idx}`} className="mx-auto carousel-img" />
            </div>
          ))}
        </Slider>
      </div>

    </section>
  );
}
