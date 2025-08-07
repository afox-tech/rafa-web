import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
import Navbar from "../../Components/Navbar/Navbar";
import CardSection from "../../Components/HomeSections/CardSection.jsx";
import VideoSection2 from "../../Components/VideoSection2/VideoSection2";
import MainHeroSection from "../../Components/HomeSections/MainHeroSection";
import CardSectionTwo from "../../Components/HomeSections/CardSection2.jsx";
import CardSectionThree from "../../Components/HomeSections/CardSection3.jsx";

gsap.registerPlugin(ScrollTrigger);

import "../../App.css";
import "../Home/Home.css";
import Footer from "../../Components/Footer/Footer.jsx";
import Section6 from "../../Components/HomeSections/Section6.jsx";
import Section4Card from "../../Components/HomeSections/Section4Card.jsx";
import NavigationBlack from "../../Components/Navbar/NavigationBlack.jsx";
import EarthAnimation from "../../Components/EarthAnimation/EarthAnimation.jsx";
import PerformanceSection from "../../Components/HomeSections/PerformanceSection.jsx";

const Home = () => {
  const videoRef = useRef(null);
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    // if (videoRef.current) {
    //   videoRef.current.play().catch((error) => {
    //     console.log("Autoplay error:", error);
    //   });
    // }
  }, []);

  useGSAP(() => {
    gsap.to(".middle-bar", {
      x: window.innerWidth,
      duration: 2.5,
      ease: "power2.out",
    });

    gsap.fromTo(
      ".bottom-bar",
      {},
      {
        y: 50,
        height: 0,
        duration: 1,
        scrollTrigger: {
          scroller: ".container",
          trigger: "#main1",
          scrub: 1,
        },
      }
    );

    gsap.to(".side-bar.left", {
      width: "0",
      duration: 1,
      delay: 2.5,
      scrollTrigger: {
        scroller: ".container",
        trigger: "#bottom-overlay",
        toggleActions: "play none none none",
        scrub: 2,
      },
    });

    gsap.fromTo(
      ".side-bar.right",
      {},
      {
        x: 50,
        width: 0,
        duration: 1,
        scrollTrigger: {
          scroller: ".container",
          trigger: "#main1",
          scrub: 1,
        },
      }
    );

    gsap.to(".video-container", {
      zIndex: -1,
      duration: 1.8,
      scrollTrigger: {
        scroller: ".container",
        trigger: ".section-logos",
        scrub: 1,
        start: "top 43%",
        end: "bottom top",
      },
    }),
      gsap.to("#black_nav_bar", {
        zIndex: 100,
        scrollTrigger: {
          scroller: ".container",
          trigger: ".black-nav-bar",
          scrub: 1,
          start: "top 1%",
        },
      });
  }, []);

  // Lazy Load Sections once, no reloading on scroll up/down
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleSections((prevSections) => {
          const newSections = { ...prevSections };
          entries.forEach((entry) => {
            const section = entry.target.getAttribute("data-section");
            // Check if the section is visible and mark it as loaded
            if (entry.isIntersecting && !newSections[section]) {
              newSections[section] = true; // Mark as loaded
              // Unobserve after loading once to prevent multiple renders
              entry.target.classList.add("loaded"); // Optional: Add class to show it's loaded
              observer.unobserve(entry.target); // Stop observing once loaded
            }
          });
          return newSections;
        });
      },
      { threshold: 0.3 } // Trigger when 30% of section is visible
    );

    document.querySelectorAll(".lazy-section").forEach((section) => {
      if (!section.classList.contains("loaded")) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div className="container overflow-x-hidden">
        <div className="section1 section-01">
          <div className="video-container hidden md:block">
            <video
              muted
              loop
              autoPlay
              playsInline
              ref={videoRef}
              preload="auto"
              id="background-video"
              className="w-[100vw] h-[100vh]"
            >
              <source
                src="/videos/low-resvideo1.webm?v=1"
                type="video/webm"
                media="(max-width: 768px)"
              />
              <source
                src="/videos/video1.webm?v=1"
                type="video/webm"
                media="(min-width: 769px)"
              />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="section-01-overlay px-5 md:px-0">
            <div
              id="top-hero"
              className="h-screen md:h-[38vh] xl:h-[45vh] flex flex-col justify-end"
            >
              <Navbar></Navbar>
              <div className="md:hidden ">
                <div className="crop-wrapper">
                  <div className="cropper-text-mobile">
                    <img src="/assets/svg/headerintro.svg" alt="Intro" />
                  </div>
                </div>
                <video
                  muted
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  ref={videoRef}
                  className="w-[100vw] pt-8"
                >
                  <source
                    src="/videos/low-resvideo1.webm?v=1"
                    type="video/webm"
                    media="(max-width: 768px)"
                  />
                  <source
                    src="/videos/video1.webm?v=1"
                    type="video/webm"
                    media="(min-width: 769px)"
                  />
                  Your browser does not support the video tag.
                </video>
              </div>
              <MainHeroSection></MainHeroSection>
            </div>

            <div className="hidden md:flex" id="bottom-overlay">
              <div className="side-bar left  h-[100vh] w-[5vw] fixed z-[2]"></div>
              <div className="middle-bar  h-[50vh]  z-[2]"></div>
              <div className="side-bar right   h-[100vh] w-[5vw] fixed"></div>
              <div className="bottom-bar md:h-[2vh] xl:h-[5vh] w-[100vw] fixed"></div>
            </div>
          </div>
        </div>

        <div className="section section-logos">
          <VideoSection2 />
        </div>

        <NavigationBlack />
        <div className="black-nav-bar"></div>

        <div className="container-class section-05 desktop">
          <div id="cards">
            <div
              className="lazy-section card-body section section-02"
              data-section="CardSection"
            >
              <CardSection
                key="CardSection"
                isVisible={visibleSections["CardSection"]}
              />
            </div>
            <div
              className="lazy-section card-body section section-03"
              data-section="CardSectionTwo"
            >
              <CardSectionTwo
                key="CardSectionTwo"
                isVisible={visibleSections["CardSectionTwo"]}
              />
            </div>
            <div
              className="lazy-section card-body section section-04"
              data-section="CardSectionThree"
            >
              <CardSectionThree
                key="CardSectionThree"
                isVisible={visibleSections["CardSectionThree"]}
              />
            </div>
          </div>
        </div>

        <div
          className="lazy-section section-05 mobile"
          data-section="CardSection"
        >
          <CardSection
            key={CardSection}
            isVisible={visibleSections["CardSection"]}
          />
        </div>
        <div
          className="lazy-section section-05 mobile"
          data-section="CardSectionTwo"
        >
          <CardSectionTwo
            key={CardSectionTwo}
            isVisible={visibleSections["CardSectionTwo"]}
          />
        </div>
        <div
          className="lazy-section section-05 mobile"
          data-section="CardSectionThree"
        >
          <CardSectionThree
            key={CardSectionThree}
            isVisible={visibleSections["CardSectionThree"]}
          />
        </div>

        <div
          className="lazy-section section section-05 featured"
          data-section="Section4Card"
        >
          <Section4Card key="Section4Card" />
        </div>

        <div
          className="section section-06 lazy-section"
          data-section="PerformanceSection"
        >
          <PerformanceSection
            key="PerformanceSection"
            isVisible={visibleSections["PerformanceSection"]}
          />
        </div>

        <div className="section7 section-07 ">
          <div className="relative flex">
            <EarthAnimation />
            <Section6 />
          </div>
        </div>

        <div className="section8 bg-black h-auto md:h-[100vh]">
          <Footer></Footer>
        </div>
      </div>
    </div>
  );
};

export default Home;
