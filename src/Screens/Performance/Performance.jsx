import React, { useEffect, useState } from "react";
import "../../Screens/Home/Home.css";

// COMPONENTS
import OurPartners from "../../Components/OurPartners/OurPartners.jsx";
import Footer from "../../Components/Footer/Footer.jsx";

const Performance = () => {
  const [show, setShow] = useState(false);

  const changeState = () => {
    setShow(!show);
  };

  return (
    <>
      <div className="about-page container overflow-x-hidden">
        <section className="performance-hero relative">
          <div className="video-container-perf hidden md:block">
            <video muted loop autoPlay playsInline id="background-video" src="/videos/Performance.webm?v=1" type="video/webm" className="w-[100vw] h-[100vh]" ></video>
          </div>
          <div className="bg-transparent fixed w-[100vw] top-0 z-[100]">
            <nav className="hidden md:flex text-xl py-5 justify-between px-24 text-white">
              <a href="/">
                <img src="/assets/RAFA-Racing-Mark-Wht 1.png" alt="Rafa" className="h-[30px]" />
              </a>
              <a href="/about">
                <p className="font-Titillium text-[16px]">About</p>
              </a>
              <a href="/amenities">
                <p className="font-Titillium text-[16px]">
                  Amenities & Services
                </p>
              </a>
              <a href="/performance">
                <p className="font-Titillium text-[16px]">Performance Center</p>
              </a>
              <a href="/career">
                <p className="font-Titillium text-[16px]">Careers</p>
              </a>
              <a href="/contact">
                <p className="font-Titillium text-[16px]">Contact</p>
              </a>
            </nav>

            <nav className="block md:hidden">
              <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse" >
                  <img src="/assets/RAFA-Racing-Mark-Wht 1.png" className="h-8" alt="Rafa" />
                </a>
                <button onClick={() => { changeState(); }} data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white" aria-controls="navbar-default" aria-expanded="false" >
                  <img src="/assets/open-menu.png" style={{ maxWidth: "unset" }} className={show ? "hidden" : ""} alt="" />
                  <img src="/assets/close-menu.png" style={{ maxWidth: "unset" }} className={!show ? "hidden" : ""} alt="" />
                </button>

                <div className={ show ? "w-full md:block md:w-auto bg-[#ba2427] z-[20]" : "hidden" } id="navbar-default" >
                  <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0  text-[30px]">
                    <li>
                      <a href="/about" className="block py-2 px-3 text-white font-Titillium" aria-current="page" >
                        About
                      </a>
                    </li>
                    <li>
                      <a href="/amenities" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Amenities & Services
                      </a>
                    </li>
                    <li>
                      <a href="/performance" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Performance Center
                      </a>
                    </li>
                    <li>
                      <a href="/career" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Careers
                      </a>
                    </li>
                    <li>
                      <a href="/contact" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </div>

          <div className="md:flex md:p-10 items-end w-[100vw]  bottom-4">
            <div className="w-[100%] block md:hidden  pb-[50px] px-5 max-[380px]:pt-[40px]">
              <span className="uppercase text-white text-[40px] font-medium overflow-hidden">
                <div className="first-line">
                  <h1 className="text[#E72427]">
                    An F1-level
                    <br />
                    Performance center
                    <br />
                    at your fingertips
                  </h1>
                </div>
              </span>
            </div>

            <img src="/assets/perfromance.gif" className="block md:hidden" alt="" />

            <div id="TEXTSTART" className="w-[100%] z-10 relative md:opacity-[80%] hidden md:block" >
              <span className="uppercase text-[#E72427] leading-[60px] text-[105px] font-medium overflow-hidden min-[1666px]:text-[120px]">
                <div className="PerformaneCenterPage first-line">
                  <h1 className="text-[#ff282bc9] leading-none text-[5rem]">
                    An F1-level
                  </h1>
                </div>
              </span>
              <span className="text-[#E72427] z-50 text-[105px] font-light uppercase overflow-hidden">
                <div className="PerformaneCenterPage">
                  <h1 className="text-[#ff282bc9] leading-none text-[5rem]">
                    Performance center
                  </h1>
                </div>
              </span>

              <span className="text-[#E72427] z-50 text-[80px] font-light uppercase overflow-hidden">
                <div className="PerformaneCenterPage last-line">
                  <h1 className="text-[#ff282bc9] leading-none text-[5rem]">
                    at your fingertips
                  </h1>
                </div>
              </span>
            </div>

            <div className=" leading-[1.2rem] pb-2 pt-10 md:pt-0 px-5 md:px-0 right-[30px] bottom-[50px] md:w-[440px]">
              <p className="text-white font-Titillium text-[0.8rem] leading-none max-[800px]:text-[1.25rem] leading-[1.75rem] ">
                Our F1-inspired training facility features state-of-the-art
                equipment and programming designed by some of the top minds in
                racing, plus pro-level development and coaching.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="w-[100vw] h-[100vh] block md:hidden">
            <div className="h-[15vh] flex justify-end">
              <img
                src="/assets/mobile-baseline-top.png"
                className="h-[100%]"
                alt=""
              />
            </div>
            <div className="h-[35vh] bg-[#BA2427] flex px-5">
              <div className="flex our-partners-right">
                <span className="text-white text-5xl">
                  <h1 className="">Baseline and Periodical Progress Testing</h1>
                </span>
                <p className="py-5 text-white text-xl">
                  App-based driver progress tracking, programming and mentoring
                </p>
              </div>
            </div>
            <div className="h-[15vh]">
              <img
                src="/assets/mobile-baseline-bottom.png"
                className="h-[100%]"
                alt=""
              />
            </div>

            <div className="p-5 flex h-[35vh] border">
              <div className="flex our-partners-right ">
                <span className="text-[#ba2427] text-4xl font-semibold min-[1666px]:text-7xl">
                  <h1 className="text-[#ba2427]">
                    Exclusive, Personalized Programs
                  </h1>
                </span>

                <p className="py-5 pr-24 text-xl">
                  Dedicated vetted physios in our network for pro/pro-am racing,
                  track days & general wellness
                </p>
              </div>
            </div>
          </div>
          <div className="w-[100vw] h-[100vh] hidden md:flex">
            <div className="w-[60%] h-[100vh]">
              <div className="baseline-1-1 h-[50vh]">
                <img src="/assets/baseline-1-1.png" alt="" />
              </div>

              <div className="baseline-1-2 h-[50vh] flex pl-24">
                <div className="flex our-partners-right">
                  <span className="text-white text-4xl font-semibold min-[1666px]:text-7xl">
                    <h1 className="">
                      Baseline and Periodical
                      <br />
                      Progress Testing
                    </h1>
                  </span>

                  <p className="py-5 text-white">
                    App-based driver progress tracking, programming and
                    mentoring
                  </p>
                </div>
              </div>
            </div>

            <div className="w-[40%] h-[100vh]">
              <div className="baseline-2-1 h-[50vh]">
                <img
                  src="/assets/baseline-2-1.png"
                  alt=""
                  className="h-[100%]"
                />
              </div>

              <div className="baseline-2-2 h-[50vh] flex">
                <div className="flex our-partners-right ">
                  <span className="text-[#ba2427] text-4xl font-semibold min-[1666px]:text-7xl">
                    <h1 className="text-[#ba2427]">
                      Exclusive,
                      <br />
                      Personalized Programs
                    </h1>
                  </span>

                  <p className="py-5 pr-24">
                    Dedicated vetted physios in our network for pro/pro-am
                    racing, track days & general wellness
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="w-[100vw] h-[100vh] block md:hidden">
            <div className="h-[15vh] flex justify-end">
              <img
                src="/assets/mobile-baseline-top-black.png"
                className="h-[100%]"
                alt=""
              />
            </div>
            <div className="h-[35vh] bg-[#000] flex px-5">
              <div className="flex our-partners-right">
                <span className="text-white text-5xl">
                  <h1 className="">Pro-level Personal Training</h1>
                </span>
                <p className="py-5 text-white text-xl">
                  Physios, nutritionists, chiropractors/ posture doctors & more
                </p>
              </div>
            </div>
            <div className="h-[15vh]">
              <img
                src="/assets/mobile-baseline-bottom-black.png"
                className="h-[100%]"
                alt=""
              />
            </div>

            <div className="p-5 flex border h-[35vh]">
              <div className="flex our-partners-right ">
                <span className="text-[#ba2427] text-4xl font-semibold min-[1666px]:text-7xl">
                  <h1 className="text-[#ba2427]">
                    Recovery and Treatment Area
                  </h1>
                </span>
                <p className="py-5 pr-24 text-xl">
                  With infrared sauna, cold and hot plunge baths
                </p>
              </div>
            </div>
          </div>

          <div className="w-[100vw] h-[100vh] hidden md:flex">
            <div className="w-[40%] h-[100vh]">
              <div className="train-1-1 h-[50vh] flex pl-24">
                <div className="flex our-partners-right ">
                  <span className="text-[#ba2427] text-4xl font-semibold min-[1666px]:text-7xl">
                    <h1 className="text-[#ba2427]">
                      Recovery and
                      <br /> Treatment Area
                    </h1>
                  </span>
                  <p className="py-5 pr-24">
                    With infrared sauna, cold and
                    <br /> hot plunge baths
                  </p>
                </div>
              </div>

              <div className="train-1-2 h-[50vh] flex pl-24">
                <img src="/assets/train-1-2.png" className="w-[100%]" alt="" />
              </div>
            </div>

            <div className="w-[60%] h-[100vh]">
              <div className="train-2-1 h-[50vh] flex pl-24">
                <div className="flex our-partners-right pl-24">
                  <span className="text-[#ba2427] text-4xl font-semibold min-[1666px]:text-7xl">
                    <h1 className="text-[#ba2427]">
                      Pro-level
                      <br /> Personal Training
                    </h1>
                  </span>
                  <p className="py-5 pr-24 text-white">
                    Physios, nutritionists, chiropractors/
                    <br /> posture doctors & more
                  </p>
                </div>
              </div>

              <div className="train-2-2 h-[50vh] flex pl-24">
                <div className="flex our-partners-right items-center">
                  <span className="text-[#ba2427] text-6xl font-semibold min-[1666px]:text-7xl">
                    <h1 className="text-[#ba2427]">
                      WANT TO TRAIN
                      <br /> LIKE THE PROS?
                    </h1>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="md:h-{120vh]">
          <OurPartners />
        </section>

        <section className="bg-black h-auto md:h-[100vh]">
          <Footer />
        </section>
      </div>
    </>
  );
};

export default Performance;
