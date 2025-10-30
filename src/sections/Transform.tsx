import React from 'react';
import Image from 'next/image';
import Before1 from "@/assets/images/before1.png";
import Before2 from "@/assets/images/before2.png";
import Before3 from "@/assets/images/before3.png";
import After1 from "@/assets/images/after1.png";
import After2 from "@/assets/images/after2.png";
import After3 from "@/assets/images/after3.png";

const TransformationSection = () => {
  return (
    <div className="py-20" style={{background: '#F8F9FA'}}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start rounded-3xl p-4 lg:p-8 gap-6 lg:gap-0" style={{background: '#F1FAFC'}}>
      
          <div className="lg:col-span-1 text-center lg:text-left">
            <h2 className="font-bold mb-4" style={{
              fontFamily: 'Inter',
              fontSize: '40px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#0077B6'
            }}>
              The<br className="hidden lg:block" /><span className="lg:hidden"> </span>Transformation
            </h2>
            <p className="text-gray-700 text-lg" style={{fontFamily: 'Inter'}}>
              See how Cliquo revolutionizes influencer marketing
            </p>
          </div>

          
          <div className="lg:col-span-1 w-full lg:w-auto">
            <div className="rounded-2xl p-6 lg:p-8 w-full lg:w-[420px] h-auto lg:h-[238px]" style={{background: '#FFF5F5', border: '1px solid #FED7D7'}}>
              <h3 className="font-bold mb-6" style={{
                fontFamily: 'Inter',
                fontSize: '28px',
                fontWeight: 700,
                color: '#E53E3E',
                lineHeight: '1.2'
              }}>
                Before
              </h3>
              
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <Image 
                    src={Before1} 
                    alt="Before icon 1" 
                    width={24}
                    height={24}
                    className="flex-shrink-0"
                  />
                  <p className="text-gray-700" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400}}>
                    7+ tools for communication and contracts
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Image 
                    src={Before2} 
                    alt="Before icon 2" 
                    width={24}
                    height={24}
                    className="flex-shrink-0"
                  />
                  <p className="text-gray-700" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400}}>
                    Missed deadlines and lost opportunities
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Image 
                    src={Before3} 
                    alt="Before icon 3" 
                    width={24}
                    height={24}
                    className="flex-shrink-0"
                  />
                  <p className="text-gray-700" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400}}>
                    Endless back and forth chaos
                  </p>
                </div>
              </div>
            </div>
          </div>

          
          <div className="lg:col-span-1 w-full lg:w-auto lg:ml-12">
            <div className="rounded-2xl p-6 lg:p-8 w-full lg:w-[389px] h-auto lg:h-[238px]" style={{background: '#F0FFF4', border: '1px solid #C6F6D5'}}>
              <h3 className="font-bold mb-6" style={{
                fontFamily: 'Inter',
                fontSize: '28px',
                fontWeight: 700,
                color: '#38A169',
                lineHeight: '1.2'
              }}>
                After
              </h3>
              
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <Image 
                    src={After1} 
                    alt="After icon 1" 
                    width={24}
                    height={24}
                    className="flex-shrink-0"
                  />
                  <p className="text-gray-700" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400}}>
                    Everything in one unified dashboard
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Image 
                    src={After2} 
                    alt="After icon 2" 
                    width={24}
                    height={24}
                    className="flex-shrink-0"
                  />
                  <p className="text-gray-700" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400}}>
                    40% faster campaign turnaround
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Image 
                    src={After3} 
                    alt="After icon 3" 
                    width={24}
                    height={24}
                    className="flex-shrink-0"
                  />
                  <p className="text-gray-700" style={{fontFamily: 'Inter', fontSize: '16px', fontWeight: 400}}>
                    Zero "lost email" panic
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TransformationSection;