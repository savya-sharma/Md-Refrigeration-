import React from 'react';
import { BiLogoGmail } from "react-icons/bi";
import { MdLocationPin } from "react-icons/md";

const CONTACT_INFO = [
    {
        icon: <BiLogoGmail className="w-5 h-5" />,
        value: "Mail-bantisharma.sharma84@gmail.com",
    },
    {
        icon: <MdLocationPin className="w-5 h-5" />,
        value: "Sun city kota Region rajasthan",
    },
];

const Contact = () => (
    <section id="contact" className="scroll-mt-20 w-full bg-white py-10 px-4 flex flex-col items-center">
        <div className="w-full max-w-xl sm:max-w-2xl mx-auto flex flex-col gap-3">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-2">Connect with us</h2>
            <p className="text-gray-600 text-base mb-6">
                Use the feedback form below to contact us directly.
            </p>
            <form className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-4">
                    <input type="text" placeholder="First name" className="flex-1 border-b border-gray-300 px-2 py-2 outline-none focus:border-black bg-transparent" />
                    <input type="text" placeholder="Last name" className="flex-1 border-b border-gray-300 px-2 py-2 outline-none focus:border-black bg-transparent" />
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <input type="text" placeholder="Phone Number" className="flex-1 border-b border-gray-300 px-2 py-2 outline-none focus:border-black bg-transparent" />
                    <input type="email" placeholder="Email address (required)" className="flex-1 border-b border-gray-300 px-2 py-2 outline-none focus:border-black bg-transparent" required />
                </div>
                <textarea placeholder="Describe your case" rows={3} className="border-b border-gray-300 px-2 py-2 outline-none focus:border-black bg-transparent resize-none"></textarea>
                <button
                    type="submit"
                    className="w-full mt-4 text-black py-3 rounded font-semibold"
                    style={{
                        backgroundColor: '#E2F89B'
                    }}
                >
                    Contact Us
                </button>
            </form>
        </div>
        <div className="w-full max-w-3xl mx-auto mt-10 flex flex-col xs:flex-row justify-between gap-6 px-0 text-gray-700">
            {CONTACT_INFO.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm justify-center w-full xs:w-auto">
                    <span className="bg-gray-100 p-2 rounded">{item.icon}</span>
                    <span className="break-all">{item.value}</span>
                </div>
            ))}
        </div>
    </section>
);

export default Contact;