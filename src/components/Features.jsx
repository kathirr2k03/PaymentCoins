const items = [
  {
    title: "multi-user account delegation",
    desc: "Secure management, streamlined. New permissions system enables shared access while keeping your account safe. Empower larger teams with confidence and control."
  },
  {
    title: "mpc-backed node infrastructure",
    desc: "Next-gen security, built in. With multi-party computation (MPC), private keys are never stored in one place or exposed in full - even during signing. Each transaction is authorized by multiple independent nodes working together, making it nearly impossible to hack or compromise. This ensures secure, decentralized signing without a single point of failure."
  },
  {
    title: "in-house blockchain intelligence, evolved",
    desc: "Track funds, assess risk, and detect fraud with precision. Our proprietary system analyzes transactions in real time - flagging tainted or darknet-linked assets before settlement. With 98% mempool-level confirmation, checkout becomes instant, secure and seamless."
  },
];

export default function Features() {
  return (
    <section className="py-16 bg-[#010101]">
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}
        <h1
          className="relative z-10 pt-0 sm:pt-7 sm:pb-0 leading-none uppercase text-center px-6 text-white 
                     text-[40px] sm:text-[45px] md:text-[65px] lg:text-[65px] xl:text-[75px] font-light"
        >
          Key <span style={{ fontWeight: "600" }}>Features</span>
        </h1>

        {/* Features Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 mx-6 xl:grid-cols-3 xl:py-10 xl:mx-0 gap-6">
          {items.map((it, idx) => (
            <div
              key={it.title}
              className={`
                p-6 px-8 transition
                ${idx % 2 === 0 ? 'bg-[#080E1B] text-white border-none' : 'bg-[#010101] text-white border border-white'}
              `}
            >
              <h3 className="mt-3 font-semibold text-[22px] md:text-[28px] lg:text-4xl xl:text-4xl uppercase">
                {it.title}
              </h3>
              <p className="my-2 leading-[22px] text-[14px] sm:leading-[32px] sm:text-[17px] md:leading-[32px] xl:leading-[32px] xl:text-[17px] xl:mt-3 text-white">
                {it.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Subtext */}
        <p
          className="relative z-10 text-center text-white 
                     text-[16px] pt-20 sm:pt-0 sm:text-[16px] sm:mt-30  
                     md:text-[18px] md:mt-30 xl:text-[21px] xl:mt-30"
        >
          Connect with our sales team to explore tailored crypto payment solutions for your business.
        </p>

        {/* CTA Button */}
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
