import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import "../../App.css";

gsap.registerPlugin(ScrollTrigger);

const CardSection = ({ isVisible = false }) => {
  const videoRef1 = useRef(null);
  console.log("📌 Debug v.1 CardSectionone is now visible!");

  useEffect(() => {
    // if (videoRef1.current) {
    //   videoRef1.current.muted = true;
    //   videoRef1.current.play().catch((error) => {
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
        trigger: ".CardSection1Class",
        start: "top 90%",
        end: "bottom 10%",
        //  toggleActions: "restart none none none",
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
      if (i < words.length - 1) {
        NewPara += " ";
      }
    }

    ScrollParaAppear3.current.innerHTML = NewPara;
    gsap.set(`#ScrollParagraphAppear3`, {
      x: 50,
      opacity: 0,
      rotationX: 90,
      transformPerspective: 500,
    });

    gsap.to(`#ScrollParagraphAppear3`, {
      x: 0,
      opacity: 1,
      rotationX: 0,
      duration: 0.8,
      ease: "easeOut",
      stagger: 0.04,
      scrollTrigger: {
        scroller: ".container",
        trigger: ".CardSection1Class",
        start: "center 55%",
        toggleActions: "restart none none none",
      },
    });
  });

  return (
    <>
      <div
        id="CardSection3"
        className="CardSection1Class flex w-[100%] px-5 md:px-10 items-center justify-center py-16"
      >
        <div className="flex w-[50%] d-flex md:h-[100%] left-half md:pr-10 z-10 bg-white">
          <div className="text-class w-[100%] flex flex-col justify-center md:gap-14 border-solid border-b-[1px] border-[#D9D9D9]">
            <div>
              <div className="flex justify-between unparalleled">
                <h6 className="font-Titillium min-[1666px]:text-[20px] mb-[-10px]">
                  Unparalleled Amenities
                </h6>
                <div className="mobile">
                  <div className="flex">
                    <p className="text-[22px] h-[37px] border-r-[1px] border-solid border-[#D9D9D9] pr-6 text-[]">
                      01
                    </p>
                    <p className="text-[22px] pl-6 h-[10px] text-[#8d8d8d]">
                      03
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full relative z-08">
                <div className="ScrollImageHead3">
                  <div className="crop-wrapper">
                    <div className="cropper-text-section-member ">
                      {isVisible && (
                        <img
                          src="/assets/svg/MemberOnlyClubHouse.svg"
                          alt="MemberOnlyClubHouse"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="desktop w-full flex gap-28 z-10">
              <span className="border-solid border-t-[1px] border-[#D9D9D9] flex pt-8 ">
                <p className="text-[22px] h-[37px] border-r-[1px] border-solid border-[#D9D9D9] pr-6 text-[]">
                  01
                </p>
                <p className="text-[22px] pl-6 h-[10px] text-[#8d8d8d]">03</p>
              </span>

              <span className="font-Titillium text-[0.8vw]   border-solid border-t-[1px] border-[#D9D9D9] pt-8 pb-24 min-[1666px]:text-[1.2rem] min-[1440px]:pb-24 min-[1666px]:pb-28 ">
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
            id="Card1Video"
            className="md:h-[80vh] w-full"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            type="video/webm"
            ref={videoRef1}
          >
            <source
              src="/videos/Card1Video.mp4"
              type="video/mp4"
              media="(max-width: 768px)"
            />
            <source
              src="/videos/Card1Video.webm?v=1"
              type="video/webm"
              media="(min-width: 769px)"
            />
          </video>
        </div>

        <span className="paragraph md:hidden font-Titillium text-[20px] border-solid border-b-[1px] border-[#D9D9D9] py-5  min-[1666px]:text-[1.2rem]">
          <p>
            With access to our state-of-the-art racing simulators, club members
            can hone their skills, join league play, and compete in tournaments.
          </p>
        </span>
      </div>
    </>
  );
};

export default CardSection;
