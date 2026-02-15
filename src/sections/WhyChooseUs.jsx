import React from 'react';

const gridBg = {
    backgroundImage: `
    linear-gradient(to right, #e5e7eb 1px, transparent 1px),
    linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
  `,
    backgroundSize: '60px 60px',
};

const benefits = [
    {
        title: "Versatility",
        description:
            "Why coordinate multiple contractors when one expert team can handle cooling, power, solar, gas, and construction seamlessly?",
    },
    {
        title: "Premium Quality Materials",
        description:
            "We use high-grade copper, certified electrical components, and durable construction materials to ensure long-term performance.",
    },
    {
        title: "Safety First",
        description:
            "Our electrical and earthing systems follow strict regulatory standards to protect both people and infrastructure.",
    },
    {
        title: "Client-Centric Support",
        description:
            "From consultation to after-sales service, our team is always one call away.",
    },
];

const BenefitCard = ({ title, description }) => (
    <div className="flex flex-col items-center bg-white/70 shadow-md rounded-lg py-6 px-3 gap-4 border border-gray-100 hover:shadow-xl transition sm:py-8 sm:px-6">
        <span aria-hidden="true" className="mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-[#5A7D29]" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="#E2F89B" />
                <path
                    stroke="#5A7D29"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 12l3 3 7-7"
                />
            </svg>
        </span>
        <h3 className="font-semibold text-lg text-gray-800 text-center flex items-center gap-2">
            <span aria-hidden="true" className="text-[#5A7D29]">&#10003;</span>
            {title}
        </h3>
        <p className="text-gray-600 text-center text-base">{description}</p>
    </div>
);

const WhyChooseUs = () => (
    <section
        className="w-full min-h-screen py-16 flex flex-col items-center justify-center"
        style={gridBg}
    >
        <div className="w-full mx-auto flex flex-col gap-4 items-start px-4 sm:px-8 md:px-12 lg:px-[7rem]">
            <h2 className="font-bold text-gray-800 text-2xl sm:text-3xl md:text-4xl mb-2">
                Why Choose MD Refrigeration?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl mb-8">
                Choose the team that ensures quality, safety, and seamless service across all your technical and construction needs.
            </p>
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-4 px-4 sm:px-8 md:px-12 lg:px-[7rem]">
            {benefits.map((benefit, idx) => (
                <BenefitCard key={idx} {...benefit} />
            ))}
        </div>
    </section>
);

export default WhyChooseUs;