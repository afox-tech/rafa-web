import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";

import "../../App.css";

gsap.registerPlugin(ScrollTrigger);

const CardSectionThree = ({ isVisible }) => {
  const videoRef3 = useRef(null);
  console.log("📌 CardSectionThree is now visible!");


  useEffect(() => {
    // if (videoRef3.current) {
    //   videoRef3.current.muted = true;
    //   videoRef3.current.play().catch((error) => {
    //     console.log("Autoplay error:", error);
    //   });
    // }
  }, []);

  useGSAP(() => {
    gsap.to(".right-video-overlay.video3", {
      y: 5,
      opacity: 0,
      duration: 0,
      scrollTrigger: {
        scroller: ".container",
        trigger: ".CardSection2Class",
        start: "top 10%",
        end: "bottom 10%",
       // toggleActions: "restart none none none",
      },
    });
  });

  const ScrollParaAppear3 = useRef(null);
  useGSAP(() => {
    let NewPara = "";
    let Paragraph = ScrollParaAppear3.current.innerText;
    let words = Paragraph.split(" ");
    for (let i = 0; i < words.length; i++) {
      NewPara += `<span style="display: inline-block;" id="ScrollParagraphAppear3">${words[i]}</span>`;
      // ADD SPACE ON EVERY WORDS
      if (i < words.length - 1) {
        NewPara += " "; // Simple space between words
      }
    }

    ScrollParaAppear3.current.innerHTML = NewPara;
    gsap.set(`#ScrollParagraphAppear3`, {
      opacity: 0,
      x: 50,
      rotationX: 90, // 3D rotation
      transformPerspective: 500,
    });

    gsap.to(`#ScrollParagraphAppear3`, {
      opacity: 1,
      x: 0,
      rotationX: 0,
      duration: 0.8,
      ease: "easeOut",
      stagger: 0.04,
      scrollTrigger: {
        scroller: ".container",
        trigger: "#CardSection3",
        start: "center 55%",
        toggleActions: "restart none none none",
      },
    });
  });

  return (
    <>
      <div
        id="CardSection3"
        className="CardSection3Class flex w-[100%] px-5 md:px-10 items-center justify-center py-16"
      >
        <div className="flex w-[50%] d-flex md:h-[100%]  left-half md:pr-10 z-30 bg-white">
          <div className="text-class w-[100%] flex flex-col justify-center gap-14 border-solid border-b-[1px] border-[#D9D9D9] bg-white">
            <div>
              <div className="flex justify-between unparalleled md:mb-10">
                <h6 className="font-Titillium min-[1666px]:text-[20px] mb-[-10px] z-10">
                  Unparalleled Amenities
                </h6>
                <div className="mobile">
                  <div className="flex z-10">
                    <p className="text-[22px] h-[37px] border-r-[1px] border-solid border-[#D9D9D9] pr-6 text-[]">
                      03
                    </p>
                    <p className="text-[22px] pl-6 h-[10px] text-[#8d8d8d]">
                      03
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full relative z-08">
                <div className="ScrollImageHead3">
                  <div className="crop-wrapper ">
                    <div className="cropper-text-section-member ">
                      {isVisible && (
                        <img src="/assets/svg/SimSetup.svg" alt="SimSetup" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="desktop flex gap-28 min-[1360px]:w-[85%] min-[1440px]:w-[85%]  min-[1666px]:w-[80%] z-10">
              <span className="border-solid border-t-[1px] border-[#D9D9D9] flex pt-8 text-[#3d3d3d]">
                <p className="text-2xl h-[37px] border-r-[1px] border-solid border-[#D9D9D9] pr-6">
                  03
                </p>
                <p className="text-2xl pl-6 h-[10px] text-[#8d8d8d]">03</p>
              </span>
              <span className="font-Titillium text-[20px] border-solid border-t-[1px] border-[#D9D9D9] pt-8 pb-24 min-[1666px]:text-[17px] min-[1440px]:pb-24 min-[1666px]:pb-28">
                <p ref={ScrollParaAppear3} id="Para3">
                  With access to our state-of-the-art racing simulators, club
                  members can hone their skills, join league play, and compete
                  in tournaments.
                </p>
              </span>
            </div>
          </div>
        </div>

        <div className="w-[50%] relative right-half mt-5 md:mt-0">
          <div className="right-video-overlay video3"></div>
          <video
            id="Card3Video"
            className="md:h-[80vh] w-full"
            autoPlay
            muted
            loop
            playsInline
           // preload="auto"
            loading="lazy"
            src="/videos/Card3Video.webm?v=1"
            type="video/webm"
            ref={videoRef3}
          ></video>
        </div>

        <span className="md:hidden font-Titillium text-[20px] border-solid border-b-[1px] border-[#D9D9D9] py-5">
          <p className="paragraph min-[1360px]:text-[1rem] leading-[1.6rem] text-[1rem] font-light min-[1666px]:text-[1rem]">
            With access to our state-of-the-art racing simulators, club members
            can hone their skills, join league play, and compete in tournaments.
          </p>
        </span>
      </div>
    </>
  );
};

export default CardSectionThree;
