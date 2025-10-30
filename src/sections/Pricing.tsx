"use client";

import { useState } from 'react';
import marked from "@/assets/images/marked.png";

export default function PricingPlans() {
  const [activeTab, setActiveTab] = useState('Influencers');

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      features: ['5 messages', '10 proposals monthly'],
      buttonText: 'Start free trial',
      buttonStyle: 'bg-white border-2 border-[#0066A1] text-[#0066A1] hover:bg-gray-50'
    },
    {
      name: 'Starter',
      price: '$5',
      period: '/month',
      features: ['More messages', 'More groups', 'Verified badge'],
      buttonText: 'Select this Plan',
      buttonStyle: 'bg-[#0066A1] text-white hover:bg-[#005489]',
      isPopular: true
    },
    {
      name: 'Premium',
      price: '$10',
      period: '/month',
      features: ['Campaign tools', 'Templates', 'Analytics'],
      buttonText: 'Select this Plan',
      buttonStyle: 'bg-white border-2 border-[#0066A1] text-[#0066A1] hover:bg-gray-50'
    },
    {
      name: 'Unlimited',
      price: '$15',
      period: '/month',
      features: ['Full access', 'Gold badge'],
      buttonText: 'Select this Plan',
      buttonStyle: 'bg-white border-2 border-[#0066A1] text-[#0066A1] hover:bg-gray-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4" style={{ fontFamily: 'Inter', fontSize: '32px', fontWeight: 600 }}>
            Pricing Plans
          </h1>
          <p className="text-gray-600" style={{ fontFamily: 'Inter', fontSize: '18px', fontWeight: 500 }}>
            Flexibe options for influencers and and brand of all sizes
          </p>
        </div>


        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-full bg-white shadow-sm p-1 flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('Influencers')}
              className={`px-6 lg:px-8 py-3 rounded-full font-medium transition-all text-sm lg:text-base ${activeTab === 'Influencers'
                  ? 'bg-[#0066A1] text-white shadow-md'
                  : 'text-gray-700 hover:text-gray-900'
                }`}
            >
              Influencers
            </button>
            <button
              onClick={() => setActiveTab('Startups')}
              className={`px-6 lg:px-8 py-3 rounded-full font-medium transition-all text-sm lg:text-base ${activeTab === 'Startups'
                  ? 'bg-[#0066A1] text-white shadow-md'
                  : 'text-gray-700 hover:text-gray-900'
                }`}
            >
              For Startups & Brands
            </button>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 justify-items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200 hover:border-cyan-300 transition-all hover:shadow-lg flex flex-col w-full max-w-[297px]"
              style={{
                height: '396px',
                borderRadius: '30px',
                padding: '28px',
                opacity: 1
              }}
            >

              <h3 className="text-[#003D5C] mb-6" style={{ fontFamily: 'Inter', fontSize: '28px', fontWeight: 700 }}>
                {plan.name}
              </h3>


              <div className="mb-8">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                <span className="text-gray-600 ml-1">{plan.period}</span>
              </div>


              <div className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <img src={marked.src || marked} alt="" className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: '20px', color: '#000000' }}>{feature}</span>
                  </div>
                ))}
              </div>


              <button
                className={`w-full py-3 px-6 rounded-full font-semibold transition-all ${plan.buttonStyle}`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}