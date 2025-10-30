"use client";

import React, { useEffect, useRef, useState } from 'react';
import Header from "@/sections/Header";
import { HeroSection } from "@/sections/Hero";
import HowItWorksSection from "@/sections/How";
import ProblemStatementSection from "@/sections/Projects";
import FeaturesOverviewSection from "@/sections/Tape";
import TransformationSection from "@/sections/Transform";
import PricingPlans from "@/sections/Pricing";
import SuccessStories from "@/sections/Success";

// Lazy Section Wrapper Component
const LazySection = ({ children, className = "", delay = 70 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLoading(true);
          
          // Add delay to show loading state
          setTimeout(() => {
            setIsVisible(true);
            setIsLoading(false);
          }, delay);
          
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before section is visible
        threshold: 0.1
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [delay]);

  return (
    <div ref={sectionRef} className={className}>
      {isVisible ? (
        <div className="animate-fadeIn">
          {children}
        </div>
      ) : (
        <div className="w-full py-20 flex flex-col items-center justify-center min-h-[400px] gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-[#0077B6] border-r-[#0077B6] border-b-gray-200 border-l-gray-200"></div>
          {isLoading && (
            <p className="text-gray-500 animate-pulse font-medium">Loading content...</p>
          )}
        </div>
      )}
    </div>
  );
};

export default function Home() {
  return (
    <div>
      {/* Header loads immediately */}
      <Header />
      
      {/* Hero loads immediately (above the fold) */}
      <HeroSection />
      
      {/* These sections load when scrolled into view */}
      <LazySection>
        <ProblemStatementSection />
      </LazySection>
      
      <LazySection>
        <FeaturesOverviewSection />
      </LazySection>
      
      <LazySection>
        <HowItWorksSection />
      </LazySection>
      
      <LazySection>
        <TransformationSection />
      </LazySection>
      
      <LazySection>
        <PricingPlans />
      </LazySection>
      
      <LazySection>
        <SuccessStories />
      </LazySection>
    </div>
  );
}