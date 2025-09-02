import React from "react";

const KeyMarketsSolutions = () => {
  const items = [
    {
      id: 1,
      title: "LUXURY GOODS",
      points: [
        "Accept cryptocurrencies for high-value purchases online or in-store",
        "Serve a global, privacy-conscious clientele with secure, fast settlement and minimal data sharing",
        "Reduce card issues on high-ticket sales - no card chargebacks and fewer international card declines",
      ],
    },
    {
      id: 2,
      title: "FOREX",
      points: [
        "Enable fast, borderless deposits and withdrawals for traders worldwide",
        "Accept crypto without banking friction, delays, or local restrictions",
        "Securely track payments with unique deposit addresses for each trader",
        "Let traders pay with debit/credit cards while you receive crypto",
      ],
    },
    {
      id: 3,
      title: "eCOMMERCE",
      points: [
        "Easily integrate crypto payments via pre-built plugins",
        "Accept borderless payments instantly without banking delays or high FX costs",
        "Securely track payments with unique deposit addresses for each trader",
        "Reach new customers by accepting popular cryptocurrencies",
      ],
    },
    {
      id: 4,
      title: "iGAMING",
      points: [
        "Reach a global player base with fast crypto deposits and timely payouts",
        "Reduce payment friction by avoiding card issuer declines and limits",
        "Assign unique deposit addresses to players",
        "Let players pay with debit/credit cards while you receive crypto",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#030406] py-25">
      {/* Section Heading */}
      <h1 className="text-center uppercase text-white font-bold
                     text-[35px] sm:text-[45px] md:text-[55px] lg:text-[55px] xl:text-[75px]
                     leading-[1.3]">
        Solutions 
        <span className="block text-center uppercase font-thin text-white leading-none">
          for key markets
        </span>
      </h1>

      <div className="mx-auto py-10 px-4 max-w-7xl sm:pt-20 sm:p-10 xl:pt-20 xl:pb-35">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className={`
                p-6 xl:p-10 xl:px-15 lg:px-15 lg:p-10 lg:pb-15 xl:pb-15
                ${index === 0 || index === 3 ? "bg-[#02050F] border border-white" : "bg-[#0A1124] border-none"}
                ${index % 2 === 0 ? "xl:translate-y-25" : ""}
                /* Responsive ordering */
                ${item.id === 1 ? "order-1" : ""}
                ${item.id === 2 ? "order-4 xl:order-2" : ""}
                ${item.id === 3 ? "order-2 xl:order-3" : ""}
                ${item.id === 4 ? "order-3 xl:order-4" : ""}
              `}
            >
              <h2 className="text-[#F3F6FD] font-semibold mb-4
                             xl:text-[48px] xl:mb-5 text-[26px] md:text-[32px] lg:text-[48px] md:py-2">
                {item.title}
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                {item.points.map((point, idx) => (
                  <li key={idx} className="text-[#F3F6FD] text-[12px] sm:text-[15px] leading-[24px] 
                                           md:leading-[28px] md:pr-20 lg:text-[19px] lg:leading-[30px] 
                                           xl:text-[20px] xl:pr-15">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyMarketsSolutions;
