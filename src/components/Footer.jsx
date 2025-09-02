import { useState } from "react";
import footerLogo from "../assets/footer-section-image/newcpswhite.webp"; 
import footerLogo2 from "../assets/footer-section-image/ksf1label1.webp"; 
import SGS from "../assets/footer-section-image/iso-certified.svg";
import twitter from "../assets/footer-section-image/twitter.svg";
import instagram from "../assets/footer-section-image/instagram.svg";
import facebook from "../assets/footer-section-image/facebook.svg";
import telegram from "../assets/footer-section-image/telegram.svg";
import linkedin from "../assets/footer-section-image/linkedin.svg";
import youtube from "../assets/footer-section-image/youtube.svg";
import printest from "../assets/footer-section-image/printest.svg";
import tiktok from "../assets/footer-section-image/tiktok.svg";
import message from "../assets/footer-section-image/msg.svg";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setIsSending(true);
    setSuccessMessage("");


    setTimeout(() => {
      setIsSending(false);
      setSuccessMessage("Subscription activated!");
      setEmail(""); 
    }, 1000);
  };

  return (
    <footer className="bg-[#030406] text-white pb-30 pt-15">
      
      {/* Links Grid */}
      <div className="mx-auto max-w-7xl px-6 py-12 grid grid-cols-1 xl:grid-cols-4">
        
        {/* Links Columns */}
        <div className="col-span-1 xl:col-span-3 flex justify-start flex-wrap">
          {/* Column 1 */}
          <div style={{ width: '210px' }}>
            <ul className="space-y-2 text-sm text-white uppercase mb-10 text-[15px]">
              <li><a href="#">For Businesses</a></li>
              <li><a href="#">Personal Wallet</a></li>
              <li><a href="#">Merchant Tools</a></li>
              <li><a href="#">Supported coins</a></li>
              <li><a href="#">Prepaid Cards</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div style={{ width: '210px' }}>
            <ul className="space-y-2 text-sm text-white uppercase mb-10 text-[15px]">
              <li><a href="#">Integration Guide</a></li>
              <li><a href="#">Integration Options</a></li>
              <li><a href="#">API Documentation</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div style={{ width: '210px' }}>
            <ul className="space-y-2 text-sm text-white uppercase mb-10 text-[15px]">
              <li><a href="#">Contact Sales</a></li>
              <li><a href="#">Support</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">User Agreement</a></li>
              <li><a href="#">Restricted Jurisdictions</a></li>
              <li><a href="#">CoinPayments Legacy</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="col-span-1 xl:col-span-1 flex flex-col items-center xl:items-start text-center xl:text-left my-10 xl:my-0">
          <h1 className="font-bold text-lg">Newsletter</h1>
          <p className="text-white text-sm">Stay up to date with the latest news:</p>
          <form onSubmit={handleSubscribe} className="w-full sm:w-3/4 xl:w-full mt-5">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ fontSize: "15px" }}
              className="px-3 py-2 font-semibold mb-3 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl 
                         text-white text-sm rounded border-2 border-white mx-auto block bg-transparent"
            />
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex cursor-pointer items-center rounded-full px-8 py-3 text-sm font-bold border border-transparent
                         bg-gradient-to-r from-white to-sky-200 text-black
                         hover:from-white hover:to-white hover:text-black transition-all duration-300 ease-in-out
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSending ? "Sending..." : "Subscribe"}
            </button>
            {successMessage && (
              <h1 className="font-bold mt-5 text-lg">{successMessage}</h1>
            )}
          </form>
        </div>
      </div>

      {/* Logos & Socials */}
      <div className="mx-auto max-w-7xl px-6 pb-15 flex flex-col xl:flex-row items-center justify-between gap-8">
        
        {/* Logos */}
        <div className="flex items-center gap-6 justify-center">
          <img src={footerLogo} alt="CoinPayments" className="w-1/3 h-auto sm:h-38 object-contain" />
          <span className="self-stretch border-l border-white"></span>
          <img src={footerLogo2} alt="KSF1T Official Partner" className="w-1/3 h-auto sm:h-38 object-contain" />
        </div>

        {/* Social Icons */}
        <div className="flex justify-center items-center flex-wrap gap-y-4 space-x-3 text-[25px] sm:text-lg md:text-2xl text-white">
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={twitter} alt="twitter" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={instagram} alt="instagram" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={facebook} alt="facebook" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={telegram} alt="telegram" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={linkedin} alt="linkedin" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={youtube} alt="youtube" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={printest} alt="printest" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={tiktok} alt="tiktok" /></a>
          <a href="#" className="transition-transform duration-100 hover:scale-120"><img src={message} alt="message" /></a>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="mx-auto max-w-7xl px-6 text-xs text-white space-y-4">
        <div className="flex items-center space-x-2">
          <img src={SGS} alt="ISO Certified" className="h-12" />
          <p style={{ lineHeight: '24px', fontSize: '13px' }}>
            UAB Star Ventures, the COINPAYMENTS operating entity in the EU is certified to 
            ISO/IEC 27001:2022 Information Security Management System (ISMS)
          </p>
        </div>
        <p style={{ lineHeight: '24px', fontSize: '13px' }} className="text-justify mt-5">
          © 2013-{new Date().getFullYear()} CoinPayments Inc. All Rights Reserved. 
          Custodial wallet services and other virtual asset services provided by UAB Star Ventures, 
          PaidInSatoshi Inc. or their partners. UAB Star Ventures, Lvivo str. 25-104, Vilnius LT-09320, Lithuania, 
          <a href="mailto:contact@uabsv.com" className="underline pl-1">contact@uabsv.com</a>
          PaidInSatoshi Inc., Bloc Office Hub, Fifth Floor, Santa Maria Business District, 
          Panama City, the Republic of Panama.  
          <a href="mailto:contact@paidinsatoshi.com" className="underline pl-1">contact@paidinsatoshi.com</a>
        </p>
      </div>

    </footer>
  );
}
