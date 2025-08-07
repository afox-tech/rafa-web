import React from "react";
import { motion } from "framer-motion";
import "../../Screens/Home/Home.css";

const partners = [
  { id: 1, src: "/assets/porsche1.png", alt: "Porsche Motorsport" },
  { id: 2, src: "/assets/mclaren.png", alt: "McLaren" },
  { id: 3, src: "/assets/thorne.png", alt: "Thorne" },
  { id: 4, src: "/assets/812.png", alt: "812" },
  { id: 5, src: "/assets/imsa.png", alt: "IMSA" },
  { id: 6, src: "/assets/porsche2.png", alt: "Porsche" },
  { id: 7, src: "/assets/rafa.png", alt: "Rafa" },
  { id: 8, src: "/assets/keiser.png", alt: "Keiser" },
  { id: 9, src: "/assets/sro.png", alt: "SRO" },
  { id: 10, src: "/assets/podium.png", alt: "Podium" },
  { id: 11, src: "/assets/supra.png", alt: "Supra" },
];

const OurPartners = () => {
  return (
    <>
      <div className="our-partners flex p-10 items-center flex-col justify-center gap-y-5 md:gap-y-20">
        <div className="w-screen flex flex-col md:flex-row">
          <span className="block my-10 mx-auto text-[#BA2427] text-4xl font-semibold w-[100%] md:w-[50%] min-[1200px]:text-7xl">
            <h1 className="text-center">Our Partners</h1>
          </span>
          <div className="mx-5 my-5 text-[1rem] text-center flex flex-col items-left justify-center md:w-[50%] md:text-left md:text-[1.2rem]">
            <p>We proudly partner with the best— from</p>
            <p>innovative challenger brands</p>
            <p>to some of the most iconic names in motorsport.</p>
          </div>
        </div>
        <div className="overflow-hidden w-full py-8">
          <motion.div
            className="flex gap-8 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 50,
              ease: "linear",
            }}
          >
            {[...partners, ...partners, ...partners].map((partner, idx) => (
              <img
                key={idx}
                src={partner.src}
                alt={partner.alt}
                className="h-16 w-auto object-contain transition-all"
              />
            ))}
          </motion.div>
        </div>
        <div className="md:px-10">
          <button className="font-Titillium uppercase tracking-[1px] text-[13px] font-semibold pl-[4vw] pr-[4vw] bg-gradient-to-r from-[#811416] to-[#ba2427] text-white rounded-3xl px-6 py-[15px]">
            Become a Partner
          </button>
        </div>
      </div>
    </>
  );
};

export default OurPartners;
