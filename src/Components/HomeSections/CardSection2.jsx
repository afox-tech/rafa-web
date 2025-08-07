import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";

import "../../App.css";

gsap.registerPlugin(ScrollTrigger);

const CardSectionTwo = ({ isVisible }) => {
  const videoRef2 = useRef(null);
  console.log("📌 CardSectionTwo is now visible!");


  useEffect(() => {
    // if (videoRef2.current) {
    //   videoRef2.current.muted = true;
    //   videoRef2.current.play().catch((error) => {
    //     console.log("Autoplay error:", error);
    //   });
    // }
  }, []);

   useGSAP(() => {
  //   gsap.to(".right-video-overlay.video3", {
  //     y: 5,
  //     opacity: 0,
  //     duration: 0,
  //     scrollTrigger: {
  //       scroller: ".container",
  //       trigger: ".CardSection2Class",
  //       start: "top 10%",
  //       end: "bottom 10%",
  //       toggleActions: "restart none none none",
  //     },
  //   });

    gsap.to(`#ScrollParagraphAppear3`, {
      opacity: 1,
      x: 0,
      rotationX: 0,
      duration: 0.8,
      ease: "easeOut",
      stagger: 0.04,
      scrollTrigger: {
        scroller: ".container",
        trigger: ".CardSection2Class",
        start: "center 55%",
        end: "bottom 25%",
        toggleActions: "restart none none none",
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
      opacity: 0,
      x: 50,
      rotationX: 90,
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
        trigger: ".CardSection2Class",
        start: "center 55%",
        toggleActions: "restart none none none",
      },
    });
  });

  return (
    <>
      <div
        id="CardSection3"
        className="CardSection2Class flex w-[100%] px-5 md:px-10 items-center justify-center py-16"
      >
        <div className="flex w-[50%] d-flex md:h-[100%]  left-half md:pr-10 z-20 bg-white">
          <div className="text-class w-[100%] flex flex-col justify-center gap-14 border-solid border-b-[1px] border-[#D9D9D9] bg-white">
            <div>
              <div className="flex justify-between unparalleled md:mb-10">
                <h6 className="font-Titillium min-[1666px]:text-[20px] mb-[-10px] z-10">
                  Unparalleled Amenities
                </h6>
                <div className="mobile">
                  <div className="flex z-10">
                    <p className="text-[22px] h-[37px] border-r-[1px] border-solid border-[#D9D9D9] pr-6 text-[]">
                      02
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
                    <div className="cropper-text-section-member">
                      {isVisible && (
                        <img
                          src="/assets/svg/ConciergeService.svg"
                          alt="Concierge Service"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="desktop flex gap-28 min-[1360px]:w-[85%] min-[1440px]:w-[85%] min-[1666px]:w-[80%] z-10">
              <span className="border-solid border-t-[1px] border-[#D9D9D9] flex pt-8 text-[#3d3d3d]">
                <p className="text-2xl h-[37px] border-r-[1px] border-solid border-[#D9D9D9] pr-6">
                  02
                </p>
                <p className="text-2xl pl-6 h-[10px] text-[#8d8d8d]">03</p>
              </span>

              <span className="font-Titillium text-[20px] border-solid border-t-[1px] border-[#D9D9D9] pt-8 pb-24 min-[1666px]:text-[17px] min-[1440px]:pb-24 min-[1666px]:pb-28">
                <p ref={ScrollParaAppear3} id="Para3">
                  A private space to relax, play, or work. Grab a drink at the
                  lounge, take business meetings, or get plugged in with tech
                  talks, watch parties, cocktail hours, exclusive cars & coffees
                  and more.
                </p>
              </span>
            </div>
          </div>
        </div>

        <div className="w-[50%] relative right-half mt-5 md:mt-0">
          <div className="right-video-overlay video3"></div>
          <video
            id="Card2Video"
            className="md:h-[80vh] w-full"
            autoPlay
            muted
            loop
            playsInline
            loading="lazy"
            src="/videos/Card2Video.webm?v=1"
            ref={videoRef2}
          ></video>
        </div>

        <span className="paragraph md:hidden font-Titillium text-[20px] border-solid border-b-[1px] border-[#D9D9D9] py-5 bg-white">
          <p>
            A private space to relax, play, or work. Grab a drink at the lounge,
            take business meetings, or get plugged in with tech talks, watch
            parties, cocktail hours, exclusive cars & coffees and more..
          </p>
        </span>
      </div>
    </>
  );
};

export default CardSectionTwo;
