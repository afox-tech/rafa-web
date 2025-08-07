import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import React, { useEffect, useRef } from "react";

import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const VideoSection2 = () => {
  const videoRef = useRef(null);

  // AUTO PLAY VIDEO
  useEffect(() => {
    // if (videoRef.current) {
    //   videoRef.current.play().catch((error) => {
    //     console.log("Autoplay error:", error);
    //   });
    // }
  }, []);

  //   GSAP
  useGSAP(() => {
    // FULL WIDTH VIDEO
    gsap.fromTo(
      "#VideoLogo",
      {
        y: "-50vh",
        opacity: 0,
      },
      {
        ease: "power2.out",
        y: "10vh",
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          scroller: ".container",
          trigger: "#main1",
          scrub: 1,
        },
      }
    );
  });

  return (
    <div id="main1" className=" h-[100vh] w-[100%]">
      <div
        id="MainDiv"
        className="w-[100%] h-[100vh] flex  justify-center relative overflow-hidden"
      >
        <div
          id="VideoLogo"
          className={`absolute top-[2.5%] min-[1666px]:top-[5%] flex justify-center z-50  gap-3  items-center px-5 py-3 rounded-full`}
        >
          <img
            className="w-[150px] h-[50px] opacity-[90%]"
            src="/assets/RAFA-Racing-Mark-Wht 2.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default VideoSection2;
