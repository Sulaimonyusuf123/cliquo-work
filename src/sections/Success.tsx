import Image from 'next/image';
import ceoImage from "@/assets/images/ceo.png";
import manImage from "@/assets/images/man.png";
import app from "@/assets/images/app.png";
import google from "@/assets/images/app.png";
import star1 from "@/assets/images/Star2.png";

export default function SuccessStories() {
  return (
    <>
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Hear from brands and influencers who've transformed their partnerships
            </p>
          </div>

      
          <div className="relative max-w-5xl mx-auto pl-4 sm:pl-16 md:pl-20">
          
            <div className="absolute left-0 sm:left-8 top-0 sm:top-[-48px] z-10">
              <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-white shadow-xl border-4 border-white">
                <Image
                  src={ceoImage}
                  alt="Kolawole Emmanuel"
                  width={128}
                  height={128}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

           
            <div className="bg-blue-900 rounded-tr-[3rem] sm:rounded-tr-[5rem] rounded-bl-[3rem] sm:rounded-bl-[5rem] p-6 pl-24 sm:p-8 sm:pl-20 md:pl-24 lg:p-12 lg:pl-28 text-white shadow-xl">
              <div className="mb-4 sm:mb-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Kolawole Emmanuel</h3>
                <p className="text-blue-200 text-sm sm:text-lg">
                  Founder - <span className="font-medium">250K followers</span>
                </p>
              </div>

              <blockquote className="text-sm sm:text-lg lg:text-xl italic leading-relaxed">
                "As a founder, I chased big influencers - endless Dms, lost contracts, and wasted hours. 
                The frustration lit the spark for Cliquo. Today, startups and influencers can finally connect, 
                negotiate, and collaborate without the chaos."
              </blockquote>
            </div>
          </div>
        </div>

       
        <div className="max-w-[1270px] mx-auto relative z-20 px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 mb-[-16rem] sm:mb-[-20rem] md:mb-[-22rem] lg:mb-[-24rem]">
         <div className="bg-gradient-to-b from-blue-950 to-blue-900 rounded-3xl px-6 py-10 sm:px-8 sm:py-12 md:px-12 md:py-16 lg:px-16 lg:py-20 shadow-2xl">
            
            <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
             
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

             
              <div className='flex gap-2 items-center'>
                <div className="flex -space-x-2 sm:-space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white overflow-hidden bg-gray-200"
                    >
                      <Image
                        src={manImage}
                        alt="User profile"
                        width={48}
                        height={48}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                </div>

                <span className="text-white font-semibold text-base sm:text-lg">499+</span>
              </div>
            </div>

          
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-center">
              <span>Stop Chasing. Start Clicking</span>
              <Image 
                src={star1} 
                alt="Star" 
                width={48} 
                height={48}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
              />
            </h2>

           
            <p className="text-base sm:text-xl text-blue-100 mb-8 sm:mb-10 max-w-3xl mx-auto text-center px-2">
              Join the purpose-driven community where startups and influencers build partnerships that last
            </p>

            <div className="flex justify-center">
              <button className="bg-cyan-400 hover:bg-cyan-500 text-blue-900 font-semibold text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4 rounded-full inline-flex items-center gap-2 sm:gap-3 transition-all duration-300 hover:scale-105 shadow-lg">
                Sign Up for Beta Today
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

          </div>
        </div>
      </section>

 
      <div className="relative bg-gradient-to-br from-blue-900 to-blue-800 pt-48 sm:pt-64 md:pt-72 lg:pt-80 pb-12 sm:pb-16 overflow-hidden">
       
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute top-20 right-20 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute top-1/2 left-20 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute top-2/3 left-1/3 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-white rounded-full"></div>
        </div>

        
        <footer className="relative text-white py-12 sm:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 lg:gap-4">
        
          <div className="lg:col-span-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
              <h2 className="text-2xl sm:text-3xl font-bold">Cliquo</h2>
            </div>
            <p className="text-blue-200 mb-6 leading-relaxed text-sm sm:text-base">
              Empowering your projects, Enhancing your success, Every step of the way
            </p>
            
           
            <div className="flex gap-3 justify-center sm:justify-start">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-blue-700/50 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-blue-700/50 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-blue-700/50 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-blue-700/50 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Home</h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Product Features</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Benefits</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">How to Use</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">key Features</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">App</h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Mobile App</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Desktop App</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">How to Use</a></li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">All Pages</h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">App</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Blogs</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Download App Section - RESPONSIVE HEIGHT */}
          <div className="bg-blue-900 rounded-2xl p-4 h-auto sm:h-[250px] mx-auto w-full max-w-xs sm:max-w-none">
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-center">Download our App</h3>
            
            <a href="#" className="block">
              <Image 
                src={google} 
                alt="Google Play" 
                width={150}
                height={60}
                className='mx-auto'
              />
            </a>

            <a href="#" className="block mt-4 sm:mt-6">
              <Image 
                src={app} 
                alt="App Store" 
                width={150}
                height={60}
                className='mx-auto'
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
      </div>
    </>
  );
}