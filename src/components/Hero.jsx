import car from '../assets/hero-section-image/car-photo.webp';

export default function Hero() {
  return (
    <section className="relative mt-[-50px] bg-[#020406]">

      {/* Top black overlay */}
      <div className="inset-0 h-[150px] mt-[-150px] bg-black"></div>

      {/* Main Heading */}
      <h1
        style={{ fontWeight: "300" }}
        className="relative z-10 pt-0 sm:pt-7 pb-20 sm:pb-0 leading-none uppercase text-center px-6 text-[#F3F6FD] 
                   text-[45px] sm:text-[50px] md:text-[65px] xl:text-[105px]"
      >
        BANK <span style={{ fontWeight: "600" }}>YOURSELF</span>
      </h1>

      {/* Hero Image */}
      <div
        className="
          car-img-div 
          h-[90vh] -mt-[200px]          
          md:h-[50vh] md:-mt-[40px]     
          sm:-mt-[100px]                
        "
      >
        <img src={car} alt="Car" className="w-full h-full object-cover" />
      </div>

      {/* Subtext */}
      <p
        className="relative z-10 text-center text-[#F3F6FD] 
                   text-[15px] mt-[-60px] pt-20 sm:pt-0
                   sm:text-[15px] sm:mt-[-15px]  
                   md:text-[19px] md:mt-[-130px] 
                   xl:text-[20px] px-15 sm:px-24"
      >
        Instant and reliable payments for businesses and individuals, built on
        Multi-Party Computation (MPC) custody.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-5">

        <a
          href="#"
          className="inline-flex items-center rounded-full z-20 
                     px-8 py-3 font-bold text-[16px]  
                     sm:px-8 sm:text-[17px]           
                     md:px-8 md:text-[18px]           
                     lg:px-8 lg:text-[18px]          
                     xl:px-8 xl:text-[20px]           
                     bg-gradient-to-r from-blue-500 to-blue-600 text-white
                     hover:from-blue-700 hover:to-blue-500 cursor-pointer
                     transition-all duration-300 ease-in-out"
        >
          Get Started Now
        </a>

        <a
          href="#"
          className="inline-flex items-center rounded-full z-20 
                     px-8 py-3 font-bold text-[16px]   
                     sm:px-8 sm:py-3 sm:text-[17px]     
                     md:px-8 md:py-3 md:text-[18px]     
                     lg:px-8 lg:py-3 lg:text-[18px]   
                     xl:px-8 xl:py-3 xl:text-[20px]     
                     bg-gradient-to-r from-white to-sky-200 text-black border border-transparent
                     hover:from-white hover:to-white hover:text-black cursor-pointer
                     transition-all duration-300 ease-in-out"
        >
          Book a Demo
        </a>

      </div>

    </section>
  );
}
