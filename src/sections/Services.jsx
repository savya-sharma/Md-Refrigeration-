import React from 'react';
import data from '../data/data.js';

const ServiceCard = ({ service }) => (
    <div className="w-full bg-white rounded-xl shadow border border-gray-200 overflow-hidden transition-transform hover:-translate-y-1 duration-200 flex flex-col">
        <div className="relative w-full h-44">
            <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
            />
        </div>
        <div className="px-4 py-4 flex flex-col gap-2 flex-1">
            <h3 className="font-semibold text-gray-800 text-base mb-1">{service.title}</h3>
            <p className="text-gray-600 text-sm mb-4 min-h-[48px]">{service.description}</p>
            <div className="flex gap-2 mt-auto">
                <button
                    className="flex-1 px-2 py-2"
                    style={{
                        backgroundColor: '#E2F89B',
                        border: '1px solid #d1d5db',
                        borderRadius: '0.5rem',
                        color: '#333',
                        fontWeight: 500,
                        fontSize: '0.875rem', // text-sm
                        transition: 'background 0.15s',
                        cursor: 'pointer',
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = '#d3e868'}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = '#E2F89B'}
                >
                    More Info
                </button>
                <button
                    className="flex-1 px-2 py-2"
                    style={{
                        backgroundColor: '#E2F89B',
                        color: '#222',
                        borderRadius: '0.5rem',
                        fontWeight: 600,
                        fontSize: '0.875rem', // text-sm
                        transition: 'background 0.15s',
                        cursor: 'pointer',
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = '#d3e868'}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = '#E2F89B'}
                >
                    Book
                </button>
            </div>
        </div>
    </div>
);

const Services = () => (
    <section id="services" className="w-full min-h-screen bg-gray-100 py-10 scroll-mt-20">
        <div className="px-4 sm:px-8 md:px-12 lg:px-28 mx-auto pt-8">
            <header className="mb-8 text-center">
                <h1 className="font-bold text-gray-800 text-2xl sm:text-3xl mb-2">Our Services</h1>
                <p className="text-base sm:text-lg">
                    We provide integrated technical solutions across multiple industries:
                </p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map(service => (
                    <ServiceCard key={service.id} service={service} />
                ))}
            </div>
        </div>
    </section>
);

export default Services;