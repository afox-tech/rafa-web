import gsap from "gsap";
import { useRef } from "react";
import { useEffect } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";

import "../../App.css";

gsap.registerPlugin(ScrollTrigger);

const PerformanceSection = ({ isVisible }) => {
  const ParaGraph = useRef();
  const RefVideo = useRef(null);
  console.log("📌 PerformanceSection is now visible!");

  // useEffect(() => {
  //   if (RefVideo.current) {
  //     RefVideo.current.play().catch((error) => {
  //       console.log("Autoplay error:", error);
  //     });
  //   }
  // }, []);

   return (
    <>
      <div className="bg-[#0c0c0c] min-h-screen md:px-12 pb-20  py-16 max-[390px]:pb-[0px]">
        <div className="block md:hidden uppercase text-[#ba2427] text-8xl overflow-hidden opacity-[90%] text-center pb-[1rem]">
          <h1 className="text-[#BA2427] leading-[80px]  leading-[3rem] max-[380px]:text-[2.8rem] max-[380px]:leading-[2.4rem]">
            Perfor
            <br />
            mance
            <br />
            center
          </h1>
        </div>

        <div id="TEXTSTART" className="hidden  md:block w-full relative z-10">
          <div className="PerformaneCenter">
            {isVisible && (
              <img
                className="w-[45%] h-[45vh] ml-[-60px]"
                src="/assets/svg/PerformanceCenter.svg"
                alt="PerformanceCenter"
              />
            )}
          </div>
        </div>

        <div className="flex items-center md:mt-[-57px] mt-[-25px] right-half performance PerformaneCenterDiv">
          <span className="bg-[#0c0c0c] w-[75%] max-[768px]:w-[100%] video-span">
            <video
              id="Sec5BannerVideo"
              className="md:h-[80vh] w-full PerformaneCenterDivVideo"
              autoPlay
              muted
              loop
              playsInline
             // preload="auto"
              loading="lazy"
              type="video/webm"
             // ref={RefVideo}
            >
              <source src="/videos/low-resperformance.webm" type="video/webm" media="(max-width: 768px)"/>
              <source src="/videos/Performance.webm" type="video/webm" media="(min-width: 769px)"/>
            </video>
          </span>

          <div className="md:w-[50%] px-7 md:mt-40 mt-10 text-center">
            <div className=" border-solid border-t-[1px] border-[#4d4d4d] pt-7 ">
              <p
                ref={ParaGraph}
                className="text-white font-Titillium text-[15px] leading-[1.4rem] "
              >
                Our F1 inspired training facilities feature state of the eart
                equipment and programming designed in partnership with world
                class performance coaches Bradley Scanes (Max Verstappen) and
                Michael Italiano (Daniel Ricardo & Yuki Tsunoda).
              </p>
            </div>
            <a href="/performance">
              <button className="md:w-[180px] w-full font-Titillium uppercase tracking-[1px] text-[12px] font-bold  bg-gradient-to-r from-[#1E2223] to-[#161719] text-white rounded-3xl px-10 py-4 mt-[56px] min-[1666px]:mt-[90px] max-[765px]:mt-[10px] max-[765px]:w-[80vw] ">
                LEARN MORE
              </button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
 };

export default PerformanceSection;
