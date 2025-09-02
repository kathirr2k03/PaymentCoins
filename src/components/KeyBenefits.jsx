import benefitImgOne from "../assets/benefits-section-image/withdrawal-img-1.webp";
import benefitImgTwo from "../assets/benefits-section-image/invoicing-img.webp";
import benefitImgThree from "../assets/benefits-section-image/verification-img.webp";
import mobileBenefitImgOne from "../assets/benefits-section-image/withdrawal-img.webp";
import mobileBenefitImgTwo from "../assets/benefits-section-image/invoicing-img-1.webp";
import mobileBenefitImgThree from "../assets/benefits-section-image/verification-img-1.webp";

export default function KeyBenefits() {
  return (
    <section className="py-16 bg-[#030406]">
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}
        <h1 className="relative z-10 pt-0 sm:pt-7 leading-none uppercase text-center text-white 
                       text-[40px] sm:text-[45px] md:text-[65px] lg:text-[65px] xl:text-[75px] font-light">
          key <span style={{ fontWeight: "600" }}>Benefits</span>
        </h1>
        <h1 className="relative z-10 pt-2 sm:pt-2 pb-10 lg:pt-5 xl:pt-2 leading-none uppercase text-center text-white 
                       text-[40px] sm:text-[45px] md:text-[65px] lg:text-[65px] xl:text-[75px] font-light">
          that Set us Apart
        </h1>

        {/* Benefit 1 */}
        <div className="mt-10 gap-10 flex flex-col-reverse xl:flex-row xl:py-10">
          {/* Text */}
          <div className="my-6 w-full xl:w-[45%] px-10 pt-5 pb-10 md:p-10 md:px-14 sm:p-4 sm:px-10 
                          bg-[#010101] text-white border border-white xl:mt-[20px] mt-[-15px]">
            <h3 className="mt-3 font-semibold text-[22px] sm:leading-[30px] sm:text-[25px] 
                           md:leading-[46px] md:text-[45px] lg:text-5xl xl:text-5xl uppercase"> 
              <span className="block">Save Up</span> 
              <span className="block">to <span className="text-[#387EFF]">90%</span> on</span> 
              <span className="block">Withdrawal Fees</span> 
            </h3>
            <p className="my-2 leading-[22px] text-[14px] sm:leading-[26px] sm:mt-5 sm:mb-5 sm:text-[15px] 
                          md:leading-[32px] md:text-[19px] md:mt-6 lg:mt-6 lg:leading-[32px] lg:text-[19px] 
                          xl:leading-[32px] xl:text-[19px] xl:mt-6 text-white">
              Save time and money by batching withdrawals from multiple callback addresses, paying just one transaction fee.
            </p>
          </div>

          {/* Image */}
          <div className="w-[70%] xl:w-[55%] bg-[#010101] sm:w-130 md:w-180 lg:w-170 mx-auto xl:py-0 xl:px-0">
            <img src={mobileBenefitImgOne} alt="" className="block sm:hidden w-full h-full rounded-lg" />
            <img src={benefitImgOne} alt="" className="hidden sm:block w-full h-full rounded-lg" />
          </div>
        </div>

        {/* Benefit 2 */}
        <div className="mt-10 gap-10 flex flex-col-reverse xl:flex-row xl:py-10">
          <div className="my-6 w-full xl:w-[45%] px-10 pt-5 pb-10 md:p-10 md:px-14 sm:p-4 sm:px-10 
                          bg-[#010101] text-white border border-white xl:mt-[20px] mt-[-15px]">
            <h3 className="mt-3 font-semibold text-[22px] sm:leading-[30px] sm:text-[25px] 
                           md:leading-[46px] md:text-[45px] lg:text-5xl xl:text-5xl uppercase"> 
              <span className="block">Accurate</span> 
              <span className="block text-[#387EFF]">Fixed-Rate </span> 
              <span className="block">Invoicing</span> 
            </h3>
            <p className="my-2 leading-[22px] text-[14px] sm:leading-[26px] sm:mt-5 sm:mb-5 sm:text-[15px] 
                          md:leading-[32px] md:text-[19px] md:mt-6 lg:mt-6 lg:leading-[32px] lg:text-[19px] 
                          xl:leading-[32px] xl:text-[19px] xl:mt-6 text-white">
              Guarantee your payments with fixed-rate invoicing. Receive the exact amount you bill, every time.
            </p>
          </div>

          <div className="w-[70%] xl:w-[55%] bg-[#010101] sm:w-130 md:w-180 lg:w-170 mx-auto xl:py-0 xl:px-0">
            <img src={mobileBenefitImgTwo} alt="" className="block sm:hidden w-full h-full rounded-lg" />
            <img src={benefitImgTwo} alt="" className="hidden sm:block w-full h-full rounded-lg" />
          </div>
        </div>

        {/* Benefit 3 */}
        <div className="mt-10 gap-10 flex flex-col-reverse xl:flex-row xl:py-10">
          <div className="my-6 w-full xl:w-[45%] px-10 pt-5 pb-10 md:p-10 md:px-14 sm:p-4 sm:px-10 
                          bg-[#010101] text-white border border-white xl:mt-[20px] mt-[-15px]">
            <h3 className="mt-3 font-semibold text-[22px] sm:leading-[30px] sm:text-[25px] 
                           md:leading-[46px] md:text-[45px] lg:text-5xl xl:text-5xl uppercase"> 
              <span className="block text-[#387EFF]">Instant</span> 
              <span className="block">Transaction</span> 
              <span className="block">Verification</span> 
            </h3>
            <p className="my-2 leading-[22px] text-[14px] sm:leading-[26px] sm:mt-5 sm:mb-5 sm:text-[15px] 
                          md:leading-[32px] md:text-[19px] md:mt-6 lg:mt-6 lg:leading-[32px] lg:text-[19px] 
                          xl:leading-[32px] xl:text-[19px] xl:mt-6 text-white">
              See incoming deposits within seconds, not minutes. No more waiting for blockchain confirmations.
            </p>
          </div>

          <div className="w-[70%] xl:w-[55%] bg-[#010101] sm:w-130 md:w-180 lg:w-170 mx-auto xl:py-0 xl:px-0">
            <img src={mobileBenefitImgThree} alt="" className="block sm:hidden w-full h-full rounded-lg" />
            <img src={benefitImgThree} alt="" className="hidden sm:block w-full h-full rounded-lg" />
          </div>
        </div>

      </div>
    </section>
  );
}
