import React from 'react';
import { IoIosArrowRoundForward } from "react-icons/io";

const gridBg = {
    backgroundImage: `
    linear-gradient(to right, #e5e7eb 1px, transparent 1px),
    linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
  `,
    backgroundSize: '60px 60px',
};

const scrollToServices = () => {
    const section = document.getElementById("services");
    if (section) section.scrollIntoView({ behavior: "smooth" });
};

const Hero = () => (
    <section className="w-full min-h-screen" style={gridBg}>
        <div className="flex flex-col items-center justify-center gap-8 md:gap-10 pt-20">
            <h1
                className="
                    text-3xl
                    sm:text-4xl
                    md:text-5xl
                    lg:text-6xl
                    xl:text-7xl
                    font-semibold
                    leading-tight
                    text-center
                    px-2
                "
                style={{
                    lineHeight: '1.1',
                    wordBreak: 'break-word'
                }}
            >
                Building the Systems That Power,
                <br className="hidden xs:block" />
                Cool, and Protect Your World
            </h1>
            <div className="mt-6 flex flex-col items-center">
                <p className="text-base sm:text-lg md:text-xl text-center">
                    Delivering integrated cooling, power, and construction solutions
                    <br className="hidden sm:block" />
                    with precision and reliability
                </p>
                <div className="flex items-center pt-6 gap-4 sm:gap-5 justify-center">
                    <button
                        type="button"
                        onClick={scrollToServices}
                        className="bg-[#E2F89B] cursor-pointer px-3 py-2 rounded-sm text-xl transition hover:bg-[#d3e868] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Explore our services"
                    >
                        <IoIosArrowRoundForward />
                    </button>
                    <span className="text-base sm:text-lg md:text-xl">Explore our services</span>
                </div>
            </div>
        </div>
        <div className="w-full h-[80vh] mt-8">
            <img
                className="w-full h-full object-cover"
                src="/images/bgimg2.jpg"
                alt="MD Refrigeration background"
            />
        </div>
    </section>
);

export default Hero;