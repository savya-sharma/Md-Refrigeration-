import React from "react";
import { MdLocationPin } from "react-icons/md";
import { BiLogoGmail } from "react-icons/bi";
import { IoIosContact } from "react-icons/io";

const links = [
    { label: "Home", id: "", handler: (e, handleScroll) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } },
    { label: "Services", id: "services" },
    { label: "About Us", id: "about" },
    { label: "Contact", id: "contact" }
];

const contactDetails = [
    {
        icon: <IoIosContact className="w-5 h-5 text-[#E2F89B]" />,
        text: "9950208021",
        href: "tel:9950208021"
    },
    {
        icon: <BiLogoGmail className="w-5 h-5 text-[#E2F89B]" />,
        text: "Mail-bantisharma.sharma84@gmail.com",
        href: "mailto:Mail-bantisharma.sharma84@gmail.com"
    },
    {
        icon: <MdLocationPin className="w-5 h-5 text-[#E2F89B]" />,
        text: "Sun city kota Region rajasthan"
    }
];

const Footer = ({ onScrollToSection }) => {
    const handleScroll = (sectionId) => {
        if (onScrollToSection && typeof onScrollToSection === "function") {
            onScrollToSection(sectionId);
        } else {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <footer className="w-full bg-gray-900 text-gray-100 pt-14 pb-6 mt-8">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-10">
                {/* Brand/Logo */}
                <div className="flex-1 flex flex-col gap-4">
                    <span className="font-bold text-xl tracking-tight">MD Refrigeration</span>
                    <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                        Integrated cooling, power, solar, and construction solutions. Reliable, precise, and client-centered across residential, commercial, and industrial projects.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-3 text-[#E2F89B]">Quick Links</h3>
                    <ul className="space-y-2 text-gray-300">
                        {links.map(({ label, id, handler }) => (
                            <li key={label}>
                                <a
                                    href={id ? `#${id}` : "/"}
                                    className="hover:text-[#E2F89B] transition"
                                    onClick={e => {
                                        e.preventDefault();
                                        if (handler) {
                                            handler(e, handleScroll);
                                        } else {
                                            handleScroll(id);
                                        }
                                    }}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Details */}
                <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-3 text-[#E2F89B]">Contact Us</h3>
                    <ul className="space-y-2 text-gray-300 text-sm">
                        {contactDetails.map((detail, i) => (
                            <li key={i} className="flex items-center gap-2">
                                {detail.icon}
                                {detail.href ? (
                                    <a href={detail.href} className="hover:text-[#E2F89B] transition">
                                        {detail.text}
                                    </a>
                                ) : (
                                    <span>{detail.text}</span>
                                )}
                            </li>
                        ))}
                    </ul>
                    <a
                        href="mailto:Mail-bantisharma.sharma84@gmail.com"
                        className="inline-block mt-5 bg-[#E2F89B] text-gray-900 font-semibold px-6 py-2 rounded shadow hover:bg-[#d4e881] transition"
                    >
                        Get a Free Consultation
                    </a>
                </div>
            </div>
            <div className="border-t mt-12 pt-6 text-center border-gray-800 text-gray-500 text-xs tracking-wide">
                &copy; {new Date().getFullYear()} MD Refrigeration. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;