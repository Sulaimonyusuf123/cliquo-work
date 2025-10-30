import React from 'react';
import { UserPlus, Target, FileSignature, BarChart3 } from 'lucide-react';
import Image from 'next/image';
import Work1 from "@/assets/images/work1.png";
import Work2 from "@/assets/images/work2.png";
import Work3 from "@/assets/images/work3.png";
import Work4 from "@/assets/images/work4.png";
import Arrow1 from "@/assets/images/Arrow1.png";
import Arrow2 from "@/assets/images/Arrow2.png";

const HowItWorksSection = () => {
  return (
    <div className="py-20" style={{ background: '#FEFEFE' }}>
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-6 font-semibold text-center" style={{ fontFamily: 'Inter', fontSize: '32px', lineHeight: '100%', letterSpacing: '0%', fontWeight: 600 }}>
            How it Works
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto font-medium text-center" style={{ fontFamily: 'Inter', fontSize: '18px', lineHeight: '28px', letterSpacing: '0%', fontWeight: 500 }}>
            Four simple steps to successful influencer partnerships
          </p>
        </div>


        <div className="space-y-12 lg:space-y-20">


          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative lg:h-[400px]">
            <div className="flex-1 lg:ml-4 w-full text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="relative">
                  <div className="flex items-center justify-center text-white font-bold text-lg" style={{ width: '76px', height: '76px', borderRadius: '9999px', opacity: 1, background: '#0077B6' }}>
                    <UserPlus className="w-6 h-6" />
                  </div>
                  <div className="absolute -top-1 -right-1 bg-white rounded-full flex items-center justify-center" style={{ width: '28px', height: '28px', border: '2px solid #0077B6' }}>
                    <span className="text-sm font-bold" style={{ color: '#0077B6' }}>1</span>
                  </div>
                </div>
              </div>
              <h3 className="text-gray-900 mb-4 font-bold" style={{ fontFamily: 'Nunito Sans', fontSize: '36px', lineHeight: '42px', letterSpacing: '0%', fontWeight: 700 }}>
                Signup & Create profile
              </h3>
              <p className="text-gray-600 text-base lg:text-lg leading-relaxed mx-auto lg:mx-0 max-w-md">
                Create your account and build your profile with your brand details or influencer portfolio
              </p>
            </div>

            <div className="absolute left-[40%] top-[35%] -translate-x-1/2 -translate-y-1/2 hidden lg:block">
              <Image
                src={Arrow1}
                alt="Arrow"
                width={100}
                height={40}
                className="object-contain"
              />
            </div>

            <div className="flex-1 w-full">
              <Image
                src={Work1}
                alt="Signup and Create Profile"
                width={592}
                height={400}
                className="rounded-lg w-full h-auto lg:w-[592px] lg:h-[400px]"
              />
            </div>
          </div>


          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12 relative lg:h-[400px]">
            <div className="flex-1 w-full lg:flex lg:justify-end text-center lg:text-left">
              <div className="flex flex-col lg:flex-row lg:items-start lg:gap-4">
                <Image
                  src={Arrow2}
                  alt="Arrow"
                  width={100}
                  height={40}
                  className="object-contain mt-4 hidden lg:block"
                />
                <div className="w-full">
                  <div className="relative mb-6 inline-block">
                    <div className="flex items-center justify-center text-white font-bold text-lg" style={{ width: '76px', height: '76px', borderRadius: '9999px', opacity: 1, background: '#0077B6' }}>
                      <Target className="w-6 h-6" />
                    </div>
                    <div className="absolute -top-1 -right-1 bg-white rounded-full flex items-center justify-center" style={{ width: '28px', height: '28px', border: '2px solid #0077B6' }}>
                      <span className="text-sm font-bold" style={{ color: '#0077B6' }}>2</span>
                    </div>
                  </div>
                  <h3 className="text-gray-900 mb-4 font-bold" style={{ fontFamily: 'Nunito Sans', fontSize: '36px', lineHeight: '42px', letterSpacing: '0%', fontWeight: 700 }}>
                    Get Matched
                  </h3>
                  <p className="text-gray-600 text-base lg:text-lg leading-relaxed mx-auto lg:mx-0 max-w-md">
                    Our algorithm suggests perfect matches based on your niche, audience, and campaign goals.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full lg:ml-2">
              <Image
                src={Work2}
                alt="Get Matched"
                width={592}
                height={400}
                className="rounded-lg w-full h-auto lg:w-[592px] lg:h-[400px]"
              />
            </div>
          </div>


          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative lg:h-[400px]">
            <div className="flex-1 lg:ml-4 w-full text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="relative">
                  <div className="flex items-center justify-center text-white font-bold text-lg" style={{ width: '76px', height: '76px', borderRadius: '9999px', opacity: 1, background: '#0077B6' }}>
                    <FileSignature className="w-6 h-6" />
                  </div>
                  <div className="absolute -top-1 -right-1 bg-white rounded-full flex items-center justify-center" style={{ width: '28px', height: '28px', border: '2px solid #0077B6' }}>
                    <span className="text-sm font-bold" style={{ color: '#0077B6' }}>3</span>
                  </div>
                </div>
              </div>
              <h3 className="text-gray-900 mb-4 font-bold" style={{ fontFamily: 'Nunito Sans', fontSize: '36px', lineHeight: '42px', letterSpacing: '0%', fontWeight: 700 }}>
                Negotiate & Sign
              </h3>
              <p className="text-gray-600 text-base lg:text-lg leading-relaxed mx-auto lg:mx-0 max-w-md">
                Discuss term, agree on deliveries, and sign contracts - all within the platform.
              </p>
            </div>

            <div className="absolute left-[40%] top-[35%] -translate-x-1/2 -translate-y-1/2 hidden lg:block">
              <Image
                src={Arrow1}
                alt="Arrow"
                width={100}
                height={40}
                className="object-contain"
              />
            </div>

            <div className="flex-1 w-full">
              <Image
                src={Work3}
                alt="Negotiate and Sign"
                width={592}
                height={400}
                className="rounded-lg w-full h-auto lg:w-[592px] lg:h-[400px]"
              />
            </div>
          </div>


          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12 relative lg:h-[400px]">
            <div className="flex-1 w-full lg:flex lg:justify-end lg:ml-8 text-center lg:text-left">
              <div className="flex flex-col lg:flex-row lg:items-start lg:gap-4 max-w-xl">
                <Image
                  src={Arrow2}
                  alt="Arrow"
                  width={100}
                  height={40}
                  className="object-contain mt-4 hidden lg:block"
                />
                <div className="w-full">
                  <div className="relative mb-6 inline-block lg:ml-12">
                    <div className="flex items-center justify-center text-white font-bold text-lg" style={{ width: '76px', height: '76px', borderRadius: '9999px', opacity: 1, background: '#0077B6' }}>
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <div className="absolute -top-1 -right-1 bg-white rounded-full flex items-center justify-center" style={{ width: '28px', height: '28px', border: '2px solid #0077B6' }}>
                      <span className="text-sm font-bold" style={{ color: '#0077B6' }}>4</span>
                    </div>
                  </div>
                  <h3 className="text-gray-900 mb-4 font-bold lg:ml-16" style={{ fontFamily: 'Nunito Sans', fontSize: '36px', lineHeight: '42px', letterSpacing: '0%', fontWeight: 700 }}>
                    Collaborate & Track
                  </h3>
                  <p className="text-gray-600 text-base lg:text-lg leading-relaxed mx-auto lg:mx-0 lg:ml-16 max-w-md">
                    Discuss term, agree on deliveries, and sign contracts - all within the platform.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full lg:ml-4">
              <Image
                src={Work4}
                alt="Collaborate and Track"
                width={592}
                height={400}
                className="rounded-lg w-full h-auto lg:w-[592px] lg:h-[400px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksSection;