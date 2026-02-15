import React from 'react';

const aboutText = [
    "At MD Refrigeration, we don’t just offer services—we engineer and maintain the systems that ensure homes, businesses, and industries operate effortlessly. Starting as a dedicated refrigeration company, we have grown into a multi-disciplinary provider, delivering complete solutions in cooling, electrical, solar, LPG, and construction, meeting diverse and complex needs with one unified team.",
    "We proudly serve residential, commercial, and industrial clients, emphasizing meticulous technical precision alongside dependable, long-term reliability. Our scope covers cutting-edge air conditioning, efficient water cooling, advanced electrical systems, and compliant gas line installations—comprehensively supporting critical infrastructure with deep expertise and a proactive approach.",
    "From guiding clients toward smart and sustainable solar energy adoption that lowers operational costs, to managing construction projects through every phase—from the initial foundation to final handover—we’re committed to delivering structures that meet today’s standards for safety, durability, and performance.",
    "Our work is driven by premium materials, rigorous safety procedures, and responsive client communication, all so we can deliver integrated, future-proof solutions under a single trusted name—MD Refrigeration."
];

const About = () => (
    <section
        id="about"
        className="w-full min-h-screen bg-gray-100 px-4 sm:px-8 md:px-12 lg:px-[7rem] pt-8 md:pt-[4rem] scroll-mt-20"
    >
        <div className="flex flex-col lg:flex-row lg:justify-between pt-8 md:pt-[6rem] gap-8 lg:gap-0">
            <h1 className="font-bold text-gray-800 text-2xl sm:text-3xl md:text-[2rem] mb-6 lg:mb-0 text-left">
                About Us
            </h1>
            <div className="space-y-6 text-base sm:text-[1.1rem] md:text-[1.2rem] max-w-full lg:max-w-4xl leading-relaxed">
                {aboutText.map((para, idx) => (
                    <p key={idx}>{para}</p>
                ))}
            </div>
        </div>
    </section>
);

export default About;