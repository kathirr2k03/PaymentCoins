const items = [
  {
    title: "Fiat Conversion Made Easy",
    desc: "Accept credit card payments and receive crypto directly in your wallet, or convert your crypto earnings into fiat currencies and deposit them into your bank."
  },
  {
    title: "Automatic Fund Recovery",
    desc: "Recovering funds sent to the wrong address on the same chain is as easy as flipping a switch. No waiting, no stress, no support needed."
  },
  {
    title: "Insured Funds for Merchants",
    desc: "Store your funds with confidence. Our custody services are insured to protect your assets."
  },
  {
    title: "Seamless Integration",
    desc: "Easy integration with existing e-commerce platforms, accounting software, and point-of-sale systems."
  },
  {
    title: "Multi-Sig Custody for Enterprises",
    desc: "Enhanced security with multi-signature custody solutions tailored for enterprise users."
  },
  {
    title: "Telegram Payment Bot",
    desc: "Monetize your Telegram groups by accepting crypto and credit card payments. Grow your community and unlock new revenue opportunities with ease."
  }
];

export default function Integrations() {
  return (
    <section className="py-6 pb-20 bg-[#030406]">
      <div className="mx-auto max-w-7xl px-4">

        {/* Integration Cards Grid */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="w-full px-6 p-4 md:p-5 md:px-10 sm:p-5 sm:px-10 xl:px-14 xl:p-5 
                         bg-[#010101] text-white border border-[#93969A]"
            >
              <h3
                className="mt-3 text-[#E8EAF1] font-semibold text-[18px]
                           sm:text-[20px]
                           md:text-[20px] xl:text-[21px] uppercase"
              >
                {item.title}
              </h3>
              <p
                className="my-2 text-[#EFF2F9] 
                           leading-[24px] text-[15px] mt-2
                           sm:leading-[22px] sm:mt-2 sm:mb-5 sm:text-[16px]
                           md:leading-[24px] md:text-[16px] md:mt-2
                           lg:leading-[24px] lg:text-[16px] lg:mt-2 
                           xl:leading-[24px] xl:text-[17px] xl:mt-2"
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Subtext */}
        <p
          className="relative z-10 text-center text-white 
                     text-[16px] pt-20 sm:pt-0
                     sm:text-[16px] sm:mt-20  
                     md:text-[18px] md:mt-20 
                     xl:text-[21px] xl:mt-20"
        >
          Instant, reliable payments for businesses of any size. <span className="font-bold">Lower fees, faster settlements.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-5">

          <a
            href="#"
            className="inline-flex items-center rounded-full z-20 
                       mt-4
                       px-8 py-3 font-bold text-[16px]    
                       sm:px-8 sm:py-3 sm:text-[17px]    
                       md:px-8 md:py-3 md:text-[18px]     
                       lg:px-8 lg:py-3 lg:text-[18px]     
                       xl:px-8 xl:py-3 xl:text-[20px]     
                       bg-gradient-to-r from-blue-500 to-blue-600 text-white
                       hover:from-blue-700 hover:to-blue-500 cursor-pointer
                       transition-all duration-300 ease-in-out"
          >
            Get Started Now
          </a>

          <a
            href="#"
            className="inline-flex items-center rounded-full z-20 
                       mt-0 xl:mt-4 lg:mt-4 md:mt-4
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

      </div>
    </section>
  );
}
