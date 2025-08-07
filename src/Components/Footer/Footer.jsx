import gsap from "gsap";
import "../../Screens/Home/Home.css";
import { useGSAP } from "@gsap/react";

const Footer = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".footer-svg-animation",
      { x: "-180%", opacity: 0 },
      {
        x: "0%",
        opacity: 1,
        duration: 1.5,
        ease: "power1.inOut",
        scrollTrigger: {
          start: "top 40%",
          trigger: "#Footer",
          scroller: ".container",
          toggleActions: "restart none none none",
        },
      }
    );
  });

  return (
    <>
      <div id="Footer" className="bg-black mb-20 md:mb-0">
        <div className="md:flex justify-center items-center gap-32 md:px-20 py-[115px] md:h-[95vh]">
          <div className="flex flex-col gap-5 overflow-hidden px-20">
            <div>
              <div className="JoinUs w-[350px]">
                <img
                  className="footer-svg-animation m-auto"
                  src="/assets/svg/JoinUs.svg"
                  alt="Join Us"
                />
              </div>
            </div>
            <a href="/contact">
              <button className="m-auto mt-[-20px] px-8 py-3 w-[300px] hidden md:block font-Titillium uppercase tracking-[1px] text-[12px] font-semibold bg-gradient-to-r from-[#811416] to-[#ba2427] text-white rounded-3xl">
                Apply for membership
              </button>
            </a>
          </div>

          <div className="md:w-[60%] pt-10 md:pt-0">
            <img className="" src="/assets/FooterImage.png" alt="" />
          </div>

          <div className="md:hidden flex flex-col gap-5 overflow-hidden p-20 items-center">
            <a href="/contact">
              <button className="font-Titillium uppercase tracking-[1px] text-[12px] font-semibold bg-gradient-to-r from-[#811416] to-[#ba2427] text-white rounded-3xl px-8 py-3">
                Apply for membership
              </button>
            </a>
          </div>
        </div>
        <div className="border-t-[1px] border-solid border-[#525252] py-3">
          <p className="block md:hidden text-[#525252] px-5 pb-5 text-center">
            &copy; 2025 Rafa Racing Club
          </p>
          <ul className="text-[#cacaca] flex gap-20 justify-between px-14 font-Titillium text-sm">
            <li className="hidden md:block">&copy; 2025 Rafa Racing Club</li>
            <a href="https://www.instagram.com/rafaracing.club">
              <li>Instagram</li>
            </a>
            <a href="https://www.tiktok.com/@rafaracing.club">
              <li>TikTok</li>
            </a>
            <a href="https://www.youtube.com/@rafaracingclub">
              <li>Youtube</li>
            </a>
          </ul>
        </div>
      </div>
    </> 
  );
};

export default Footer;
