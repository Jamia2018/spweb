import React from 'react';

const industries = [
    {
        title: 'Healthcare',
        description: 'We help doctors, clinics, and hospitals get more patients and manage their services online.',
        emoji: '👨‍⚕️',
    },
    {
        title: 'Real Estate',
        description: 'We build tools for real estate companies to show their properties and get more leads.',
        emoji: '🏢',
    },
    {
        title: 'Education',
        description: 'We work with schools, colleges, and coaching centers to build websites and manage students easily.',
        emoji: '🎓',
    },
    {
        title: 'Travel & Tourism',
        description: 'We help travel companies get more bookings and build attractive travel websites.',
        emoji: '✈️',
    },
    {
        title: 'IT & Tech',
        description: 'We support software companies with websites, branding, and digital marketing.',
        emoji: '💻',
    },
    {
        title: 'Small Businesses',
        description: 'We help local shops, startups, and small businesses grow with smart digital solutions.',
        emoji: '🏪',
    },
];

const Industries: React.FC = () => {
    return (
        <section className="py-16 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">🌍 Industries We Work With</h2>
                <p className="text-gray-600 mb-10">We work with many types of businesses and help them grow online.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map((industry, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 text-left"
                        >
                            <div className="text-4xl mb-3">{industry.emoji}</div>
                            <h3 className="text-xl font-semibold mb-2">{industry.title}</h3>
                            <p className="text-gray-600 text-sm">{industry.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Industries;
