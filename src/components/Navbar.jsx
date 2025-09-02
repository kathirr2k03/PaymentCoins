import { useState } from "react";
import logo from "../assets/nav-section-image/COINPAYMENTS-logo-totally-white.webp"; 
import logo2 from "../assets/nav-section-image/ksf1t-official-partner-label-white.webp"; 
import logo3 from "../assets/nav-section-image/cps-legacy-total-white.webp";

const nav = [
  { label: "For Businesses", href: "#", hasDropdown: true, dropdown: ["Business Features", "Merchant Tools"] },
  { label: "For Individuals", href: "#", hasDropdown: true, dropdown: ["Personal Wallet", "Prepaid Cards"] },
  { label: "Resources", href: "#", hasDropdown: true, dropdown: ["Integration Guide", "Integration Options", "API Documentation", "FAQ"] },
  { label: "Coins", href: "#", hasDropdown: false },
  { label: "Support", href: "#", hasDropdown: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("For Businesses");
  const [activeDropdown, setActiveDropdown] = useState("Business Features");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState({});

  const toggleMobileDropdown = (label) => {
    setMobileDropdownOpen((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <header
      className={`sticky top-0 z-50 h-[108px] transition-colors duration-300
        ${open ? "bg-black" : "bg-gradient-to-b from-black to-transparent"}`}
    >
      <div className="h-full flex items-center justify-between px-4 sm:px-6 lg:px-10 lg:mx-auto lg:max-w-[1500px]">
        
        {/* Logo Section */}
        <a href="#" className="flex items-center gap-2 h-full">
          {/* Logo 1 */}
          <div className="relative">
            <img src={logo} alt="CoinPayments" className="h-10.5 w-80 object-contain logo1" style={{ maxWidth: "100%" }} />
            <style>{`
              @media (max-width: 1390px) {.logo1 {height:48px; width:240px !important;}}
              @media (max-width: 768px) {.logo1 {height:36px !important; width:180px !important;}}
              @media (max-width: 480px) {.logo1 {width:150px !important;}}
            `}</style>
          </div>

          <span className="self-stretch mx-1 sm:mx-0 my-5.5 border-l border-white/50"></span>

          {/* Logo 2 */}
          <div className="relative">
            <img src={logo2} alt="CoinPayments" className="h-13 w-25 object-contain logo2" style={{ maxWidth: "100%" }} />
            <style>{`
              @media (max-width: 1390px) {.logo2 {height:50px !important; width:80px !important;}}
              @media (max-width: 800px) {.logo2 {width:80px !important;}}
              @media (max-width: 480px) {.logo2 {width:50px !important;}}
            `}</style>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-5 relative">
          {nav.map((n) => (
            <div key={n.label} className="relative group" onMouseEnter={() => setHoveredNav(n.label)} onMouseLeave={() => setHoveredNav(null)}>
              <a
                href={n.href}
                className={`flex items-center gap-1 text-sm uppercase transition
                  ${activeNav === n.label ? "font-bold text-white" : "font-light text-white hover:text-white"}`}
                onClick={() => setActiveNav(n.label)}
              >
                <span>{n.label}</span>
                {n.hasDropdown && <span className="text-lg leading-none">{hoveredNav === n.label ? "−" : "+"}</span>}
              </a>

              {n.hasDropdown && n.dropdown && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-[#1A2440] text-white rounded-lg shadow-lg p-4 min-w-[200px] z-50">
                  <ul className="flex flex-col gap-2">
                    {n.dropdown.map((item, i) => (
                      <li key={i}>
                        <a
                          href="#"
                          className={`block text-sm px-2 py-2 rounded-md transition uppercase
                            ${activeDropdown === item && activeNav === n.label
                              ? "font-bold text-white hover:bg-[#232E4D] hover:text-[#E4E6E9]"
                              : "font-normal text-white hover:bg-[#232E4D] hover:text-[#E4E6E9]"}`}
                          onClick={() => {
                            setActiveNav(n.label);
                            setActiveDropdown(item);
                          }}
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}

          {/* Desktop Buttons */}
          <a href="#" className="inline-flex items-center rounded-full px-6 py-2 text-sm font-semibold border border-white bg-black text-white hover:bg-white hover:text-black transition-colors duration-400 ease-in-out">LOG IN</a>
          <a href="#" className="inline-flex items-center rounded-full px-6 py-2 text-sm font-semibold border border-transparent bg-gradient-to-r from-white to-sky-200 text-black hover:from-white hover:to-white hover:text-black transition-all duration-300 ease-in-out">SIGN UP</a>
        </nav>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="xl:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none">
          <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${open ? "rotate-45 absolute" : ""}`} style={{ transformOrigin: "center" }}></span>
          <span className={`block w-6 h-0.5 bg-white rounded my-1 transition-all duration-300 ${open ? "opacity-0" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${open ? "-rotate-45 absolute" : ""}`} style={{ transformOrigin: "center" }}></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="xl:hidden border-t-0 md:border-t border-slate-700 bg-[#000000] h-screen">
          <div className="mx-auto max-w-7xl px-4 py-3 pb-25 flex flex-col gap-1 h-full overflow-y-auto scrollbar-hide">
            {nav.map((n) => (
              <div key={n.label} className="flex flex-col gap-1">
                <button
                  onClick={() => n.hasDropdown && toggleMobileDropdown(n.label)}
                  className={`flex justify-between cursor-pointer items-center text-sm uppercase px-3 py-2 rounded hover:text-[#E4E6E9]
                    ${activeNav === n.label ? "font-bold text-white" : "font-normal text-white"}`}
                >
                  <span>{n.label}</span>
                  {n.hasDropdown && <span>{mobileDropdownOpen[n.label] ? "−" : "+"}</span>}
                </button>

                {n.hasDropdown && n.dropdown && mobileDropdownOpen[n.label] && (
                  <div className="flex flex-col gap-1 pl-5">
                    {n.dropdown.map((item, i) => (
                      <a
                        key={i}
                        href="#"
                        className={`block text-sm px-3 py-2 rounded uppercase transition
                          ${activeDropdown === item && activeNav === n.label
                            ? "font-bold text-white hover:bg-[#232E4D] hover:text-[#E4E6E9]"
                            : "font-normal text-white hover:bg-[#232E4D] hover:text-[#E4E6E9]"}`}
                        onClick={() => {
                          setActiveNav(n.label);
                          setActiveDropdown(item);
                        }}
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Buttons */}
            <div style={{justifyContent:'flex-end'}} className="flex flex-col items-center justify-center mt-4 pt-5 rounded-xl bg-[#131D34] md:flex-row-reverse md:items-center  md:justify-start md:py-5">
              <p className="text-center text-[#F0FFFF] md:text-left md:mx-2">Bank Yourself today.</p>
              <a href="#" className="my-4 mb-5 py-2 px-6 rounded-full font-semibold text-base text-white bg-gradient-to-r from-blue-500 to-blue-600 md:my-0 md:mx-5">Sign Up</a>
            </div>
            

            {/* Mobile Logos */}
            <div className="flex flex-col my-10 md:flex-row md:justify-evenly md:items-center">
              <div className="relative mb-4 flex flex-col items-center md:mb-0">
                <img src={logo} alt="CoinPayments" className="h-8 w-80 object-contain" />
                <a href="#" className="mt-4 inline-flex items-center rounded-full px-16 py-3 text-sm font-semibold border border-transparent bg-gradient-to-r from-white to-sky-200 text-black hover:from-white hover:to-white hover:text-black transition-all duration-300 ease-in-out">Log In</a>
              </div>
              <span className="block w-44 h-[1.5px] bg-white/50 my-4 mx-auto md:w-[1px] md:h-24 md:mx-0 md:my-5.5"></span>
              <div className="relative mb-4 flex flex-col items-center md:mb-0">
                <img src={logo3} alt="CoinPayments" className="h-10 w-80 object-contain" />
                <a href="#" className="mt-4 inline-flex items-center rounded-full px-16 py-3 text-sm font-semibold border border-transparent bg-gradient-to-r from-white to-sky-200 text-black hover:from-white hover:to-white hover:text-black transition-all duration-300 ease-in-out">Log In</a>
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
