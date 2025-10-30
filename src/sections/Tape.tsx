import React from 'react';
import Image from 'next/image';
import Feature1 from '@/assets/images/Feature1.png';
import Feature2 from '@/assets/images/Feature2.png';
import Feature3 from '@/assets/images/Feature3.png';
import Feature4 from '@/assets/images/Feature4.png';
import Line from '@/assets/images/line.png';

const FeaturesOverviewSection = () => {
  return (
    <div className="py-20 px-6" style={{ backgroundColor: '#F1FAFC' }}>
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-center" style={{fontFamily: 'Inter', fontSize: '32px', fontWeight: 600, color: '#000000'}}>
            Features Overview
          </h2>
          <p className="max-w-3xl mx-auto text-center" style={{fontFamily: 'Inter', fontSize: '18px', fontWeight: 500, color: '#6B7280'}}>
            Everything you need to create successful brand-influencer partnership
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
         
          <div className="text-white text-center flex flex-col items-center" style={{width: '100%', maxWidth: '260px', height: '238px', borderRadius: '20px', padding: '40px 20px', background: '#023E8A', margin: '0 auto'}}>
            <div className="mb-6" style={{width: '35px', height: '35px'}}>
               <Image 
                 src={Feature1} 
                 alt="Smart Matching" 
                 width={35} 
                 height={35}
                 style={{ width: '35px', height: '35px' }}
               />
            </div>
            <h3 className="mb-4 font-bold" style={{fontFamily: 'Inter', fontSize: '20px', lineHeight: '28px', fontWeight: 700}}>
              Smart Matching
            </h3>
            <p style={{fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', fontWeight: 400, color: '#E0F2FE'}}>
              Find partners who share your mission and values, not just vanity metrics
            </p>
          </div>

         
          <div className="text-white text-center flex flex-col items-center" style={{width: '100%', maxWidth: '260px', height: '238px', borderRadius: '20px', padding: '40px 20px', background: '#023E8A', margin: '0 auto'}}>
            <div className="mb-6" style={{width: '35px', height: '35px'}}>
              <Image 
                src={Feature2} 
                alt="One Workflow" 
                width={35} 
                height={35}
                style={{ width: '35px', height: '35px' }}
              />
            </div>
            <h3 className="mb-4 font-bold" style={{fontFamily: 'Inter', fontSize: '20px', lineHeight: '28px', fontWeight: 700}}>
              One Workflow
            </h3>
            <p style={{fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', fontWeight: 400, color: '#E0F2FE'}}>
              From proposal to signed contract - no email chaos, no tool overload
            </p>
          </div>

         
          <div className="text-white text-center flex flex-col items-center" style={{width: '100%', maxWidth: '260px', height: '238px', borderRadius: '20px', padding: '40px 20px', background: '#023E8A', margin: '0 auto'}}>
            <div className="mb-6" style={{width: '35px', height: '35px'}}>
              <Image 
                src={Feature3} 
                alt="Seamless Messaging" 
                width={35} 
                height={35}
                style={{ width: '35px', height: '35px' }}
              />
            </div>
            <h3 className="mb-4 font-bold" style={{fontFamily: 'Inter', fontSize: '20px', lineHeight: '28px', fontWeight: 700}}>
              Seamless Messaging
            </h3>
            <p style={{fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', fontWeight: 400, color: '#E0F2FE'}}>
              Chat, share files, and track milestones in real time
            </p>
          </div>

          
          <div className="text-white text-center flex flex-col items-center" style={{width: '100%', maxWidth: '260px', height: '238px', borderRadius: '20px', padding: '40px 20px', background: '#023E8A', margin: '0 auto'}}>
            <div className="mb-6" style={{width: '35px', height: '35px'}}>
              <Image 
                src={Feature4} 
                alt="Community Network" 
                width={35} 
                height={35}
                style={{ width: '35px', height: '35px' }}
              />
            </div>
            <h3 className="mb-4 font-bold" style={{fontFamily: 'Inter', fontSize: '20px', lineHeight: '28px', fontWeight: 700}}>
              Community Network
            </h3>
            <p style={{fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', fontWeight: 400, color: '#E0F2FE'}}>
              Grow with like-minded peers and build partnership that lasts
            </p>
          </div>
        </div>

       
        <div className="flex justify-center">
          <div style={{ width: '100%', maxWidth: '744px', height: '4px', backgroundColor: '#ADE8F4', borderRadius: '2px' }}>
            <Image 
              src={Line} 
              alt="Progress line" 
              width={744} 
              height={4}
              style={{ width: '100%', height: '4px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesOverviewSection;