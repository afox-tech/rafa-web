import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import React, { useState, useEffect, useRef } from "react";
import "../../Screens/Home/Home.css";

// COMPONENTS
import MainNavigation from "../../Components/Navbar/Navigation.jsx";
import OurPartners from "../../Components/OurPartners/OurPartners.jsx";
import Footer from "../../Components/Footer/Footer.jsx";

const About = () => {
  const swiperRef = useRef(null);
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    fetch("/content/about/about.json")
      .then((response) => response.json())
      .then((data) => setTeamMembers(data?.teamMembers))
      .catch((error) => console.error("Error loading about data:", error));
  }, []);

  useEffect(() => {
    const swiperContainer = swiperRef.current;
    const params = {
      navigation: true,
      pagination: true,
      injectStyles: [
        `
              .swiper-button-next,
              .swiper-button-prev {
                top:unset;
                bottom:35%;
                height: 20px;
                color:black;
              }
                @media (max-width: 768px){
                .swiper-button-prev{
                    left: 0.5rem!important;
                }
                .swiper-button-next{
                    right: 0.5rem!important;
                }
                .swiper-button-next, .swiper-button-prev{
                    bottom: 34.5% !important;
                }

                }
            .swiper-button-prev{
                left: 2.5rem;
            }
              .swiper-button-next{
                right: 2.5rem;
               }
             .swiper-button-next::after,
              .swiper-button-prev::after {
                content: "";
              }
    
              .swiper-pagination-bullet{
                display:none;
              }
          `,
      ],
    };

    Object.assign(swiperContainer, params);
    swiperContainer.initialize();
  }, []);

  return (
    <>
      <div className="about-page container overflow-x-hidden">
        <section className="about-hero bg-[#E72427] max-md:h-[130vh] ">
          <MainNavigation />
          <div className="md:flex md:px-10 px-5 mt-[70px] max-md:h-[78vh]">
            <div className="md:w-[40%] overflow-hidden  pb-10 h-[86%] md:h-[95%] ">
            <video className="h-[86vh] ml-[-15vw] max-w-min " muted autoPlay loop playsInline preload="auto" >
                <source src="/videos/RRC-Main.webm?v=1" type="video/webm" media="(max-width: 768px)" />
                <source src="/videos/RRC-Main.mp4?v=1" type="video/webm" media="(min-width: 769px)" /> Your browser does not support the video tag. </video>
            </div>

            <div className="md:w-[60%] middle-div md:pl-24 py-5">
              <div className="flex flex-col gap-5 overflow-hidden">
                <div className="md:text-[122px] md:h-[145px] text-[80px] h-[90px] max-[380px]:h-[auto] max-[380px]:text-[4rem] max-[380px]:leading-[3.5rem]">
                  <div className="">
                    <h1 className="text-white">Race</h1>
                    <div className="border-bottom-1st h-[1px] w-[60px] md:w-[100px] bg-white"></div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 overflow-hidden">
                <div className="text-white flex items-center">
                  <div className="md:text-[122px] md:h-[145px] text-[80px] h-[90px] max-[380px]:h-[auto] max-[380px]:text-[4rem] max-[380px]:leading-[3.5rem]">
                    <h1 className="text-white max-[380px]:leading-[4.5rem] "> As </h1>
                    <div className="border-bottom-1st h-[1px] w-[60px] md:w-[100px] bg-white"></div>
                  </div>
                  <div className="hidden md:block pl-10 text-[18px] max-w-[29vw]">
                    <p className="text-[0.8rem] pb-[0.5vw]"> We're a group of diehard racing enthusiasts on a mission to create community, access, and experiences that the world of motorsports has never seen. </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 overflow-hidden">
                <div className="md:text-[122px] md:h-[145px] text-[80px] h-[90px] max-[380px]:h-[auto] max-[380px]:text-[4rem] max-[380px]:leading-[4.5rem]">
                  <div className="">
                    <h1 className="text-white  max-[380px]:leading-[4.5rem]">
                      Family
                    </h1>
                    <div className="border-bottom-1st h-[1px] w-[60px] md:w-[100px] bg-white"></div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 overflow-hidden">
                <div className="text-white flex items-center">
                  <div className="md:text-[122px] md:h-[145px] text-[80px] h-[100px] max-[380px]:h-[auto] max-[380px]:text-[4rem] max-[380px]:leading-[4.5rem]">
                    <div className="">
                      <h1 className="text-white  max-[380px]:leading-[4.5rem] ">
                        Always
                      </h1>
                      <div className="border-bottom-1st h-[1px] w-[60px] md:w-[100px] bg-white"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col overflow-hidden">
                <div className="text-white flex justify-end">
                  <div className="text-white flex family-text hidden md:block">
                    <div className="pl-10 text-[1rem] w-[400px]">
                      <p className="text-[0.8rem] pb-[0.5vw]">
                        That's what led us to create the RAFA Racing Club, a
                        place where seasoned drivers and curious enthusiasts
                        alike can build community and experience the thrill and
                        camaraderie of racing in real life.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:hidden text-[18px] text-white">
                <p>
                  We're a group of diehard racing enthusiasts on a mission to
                  create community, access, and experiences that the world of
                  motorsports has never seen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-normal max-md:h-[80vh]">
          <OurPartners />
        </section>

        <section>
          <div className="h-[100vh] block relative max-md:h-[80vh]">
            <div className="flex w-full bg-[#BA2427] absolute top-0 justify-between">
              <img src="/assets/black-rafa.png" className="md:hidden absolute top-0 left-[50%]  mt-5 translate-x-[-50%] w-[110px] h-auto" alt="" />
              <div className="md:w-[40%]">
                <img src="/assets/slide-up-1.png" alt="" className="hidden md:block h-[60vh]" />
                <img src="/assets/slide-up-2.png" alt="" className="md:hidden h-[60vh] w-auto" />
              </div>

              <div className="w-[60%] hidden md:flex flex-col justify-center px-[150px]">
                <img src="/assets/logobig.png" alt="" className="w-[100%] h-auto" />
              </div>
            </div>

            <swiper-container ref={swiperRef} init="false">
              {teamMembers.map((element, index) => (
                <swiper-slide key={index}>
                  <div className="h-[60vh] bg-transparent"></div>
                  <div className="">
                    <div className="md:flex justify-between items-center px-10 h-[40vh]">
                      <img src={element?.image} className="md:hidden absolute top-[10vh] left-[50%]  translate-x-[-50%] h-[50vh] w-auto" alt="" />

                      <div className="text-[38.81px] font-semibold my-5 flex gap-3 md:block justify-center items-center text-center">
                        <div className="text-[#BA2427] font-thin text-4xl "> <h1>{element?.firstName}</h1> </div> <div className="text-black font-thin text-4xl "> <h1>{element?.lastName}</h1> </div>
                      </div>

                      <div className="w-[30vw]"></div>

                      <div className="md:w-[23vw] md:text-[23vw] text-lg: pb-2">
                        <p> {element?.bio} </p>
                      </div>
                    </div>

                    <div className="relative hidden md:block">
                      <img src={element?.image} className="absolute bottom-0 left-[15%] h-[90vh] w-auto" alt="" />
                    </div>
                  </div>
                </swiper-slide>
              ))}
            </swiper-container>
          </div>
        </section>

        <section className="bg-black h-auto md:h-[100vh]">
          <Footer />
        </section>
      </div>
    </>
  );
};

export default About;
