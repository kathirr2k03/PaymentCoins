export default function ReadyToSpeakSection() {
  return (
    <section className="bg-[#080E1B] py-20 px-6 text-center">
      <div>
        <h1
          className="text-center uppercase text-white font-thin
                     text-[35px] sm:text-[45px] md:text-[55px] lg:text-[55px] xl:text-[75px]
                     leading-[1.3]"
        >
          Ready to Speak
          <span className="block text-center uppercase font-bold text-white leading-none">
            to the Experts?
          </span>
        </h1>

        <p
          className="relative z-10 text-center text-white 
                     text-[17px] leading-8 mt-10
                     sm:text-[18px] sm:mt-10
                     md:text-[18px] md:mt-10
                     xl:text-[21px] xl:mt-10"
        >
          Connect with our team to explore how crypto payments can expand your business.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center my-5">
          <a
            href="#"
            className="inline-flex items-center rounded-full z-20 
                       mt-4 px-8 py-3 font-bold text-[16px] 
                       sm:px-8 sm:py-3 sm:text-[17px]
                       md:px-8 md:py-3 md:text-[18px]
                       lg:px-8 lg:py-3 lg:text-[18px]
                       xl:px-8 xl:py-3 xl:text-[20px]
                       bg-gradient-to-r from-blue-500 to-blue-600 text-white
                       hover:from-blue-700 hover:to-blue-500 cursor-pointer
                       transition-all duration-300 ease-in-out"
          >
            Book a Demo
          </a>
        </div>
      </div>
    </section>
  );
}
