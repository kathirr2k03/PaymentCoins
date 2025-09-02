export default function CTA() {
  return (
    <section className="py-16 bg-[#080E1B]">
      <div className="text-center">
        {/* Main Heading */}
        <h1
          className="uppercase font-bold text-white
            text-[28px] sm:text-[30px] md:text-[55px] lg:text-[55px] xl:text-[70px]
            flex flex-col xl:flex-row xl:justify-center xl:items-center"
        >
          <span
            className="text-[#387EFF]
              text-[75px] sm:text-[75px] md:text-[95px] lg:text-[95px] xl:text-[95px]
              leading-none"
          >
            40<span className="font-normal">+</span>
          </span>
          <span className="block xl:inline ml-0 xl:ml-3">Cryptocurrencies</span>
        </h1>

        {/* Subheading */}
        <h1
          className="uppercase text-white font-thin
            text-[28px] sm:text-[35px] md:text-[55px] lg:text-[55px] xl:text-[75px]
            leading-[1.3]"
        >
          <span className="block xl:inline">Accepted for </span>
          <span className="block xl:inline">Payments</span>
        </h1>
      </div>
    </section>
  );
}
