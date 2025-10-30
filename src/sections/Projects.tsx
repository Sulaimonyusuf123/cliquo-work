import React from 'react';
import Image from 'next/image';
import Problem1 from '@/assets/images/problem1.png';
import Problem2 from '@/assets/images/problem2.png';
import Problem3 from '@/assets/images/problem3.png';

const ProblemStatementSection = () => {
  return (
    <div className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
       
        <h2 className="text-gray-900 mb-6 font-semibold text-center" style={{fontFamily: 'Inter', fontSize: '22.86px', lineHeight: '100%', letterSpacing: '0%', fontWeight: 600}}>
          The Problem in Numbers
        </h2>
        
       
        <p className="text-gray-600 mb-16 max-w-3xl mx-auto font-medium text-center" style={{fontFamily: 'Inter', fontSize: '14.86px', lineHeight: '100%', letterSpacing: '0%', fontWeight: 500}}>
          Influencer marketing is broken. Here's why brands are creators need a better solution.
        </p>

      
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <div className="flex flex-col items-center">
            <div className="relative mb-6 inline-block">
              <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: '45.71px', color: '#023E8A'}}>
                72%
              </div>
              <div className="absolute -top-4 -right-8">
                <Image 
                  src={Problem1} 
                  alt="Problem 1" 
                  width={36} 
                  height={36}
                  className="w-9 h-9"
                />
              </div>
            </div>
            <p className="max-w-xs text-center" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400, color: '#010119'}}>
              72% of influencer pitches<br />
              go unanswered.
            </p>
          </div>

         
          <div className="flex flex-col items-center">
            <div className="relative mb-6 inline-block">
              <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: '45.71px', color: '#023E8A'}}>
                15%
              </div>
              <div className="absolute -top-4 -right-8">
                <Image 
                  src={Problem2} 
                  alt="Problem 2" 
                  width={36} 
                  height={36}
                  className="w-9 h-9"
                />
              </div>
            </div>
            <p className="max-w-xs text-center" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400, color: '#010119'}}>
              15% of deal value is lost to<br />
              delays and miscommunication.
            </p>
          </div>

        
          <div className="flex flex-col items-center style={{background: '#FEFEFE'}}">
            <div className="relative mb-6 inline-block">
              <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: '45.71px', color: '#023E8A'}}>
                7+
              </div>
              <div className="absolute -top-4 -right-8">
                <Image 
                  src={Problem3} 
                  alt="Problem 3" 
                  width={36} 
                  height={36}
                  className="w-9 h-9"
                />
              </div>
            </div>
            <p className="max-w-xs text-center" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400, color: '#010119'}}>
              7+ different tools are used to<br />
              manage one campaign.
            </p>
          </div>
        </div>

       
        <div className="rounded-full px-8 py-4 inline-block" style={{backgroundColor: '#CAF0F8'}}>
          <p className="font-semibold" style={{fontFamily: 'Inter', fontSize: '18.29px', lineHeight: '100%', letterSpacing: '0%', fontWeight: 600, color: '#0077BE'}}>
            With Cliquo, everything happens in one place - faster, simpler, and smarter
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProblemStatementSection;