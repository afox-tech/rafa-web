import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const PreLoader = () => {
  useGSAP(() => {
    gsap.to("#FadeOut", {
      // opacity: 0,
      duration: 1,
    });
  }, []);
  return (
    <>
      <div id="FadeOut">
        <div className="min-h-screen bg-[#E72427] text-center flex justify-center items-center">
          <img
            className="bg-transparent w-[80vw] object-cover"
            src="/assets/Logot.svg"
            alt="Rafa"
          />
        </div>
      </div>
    </>
  );
};

export default PreLoader;
