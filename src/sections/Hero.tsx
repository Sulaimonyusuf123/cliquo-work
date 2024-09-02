"use client";

import Logo from "@/assets/images/cliquo_logo.png";
import Image from "next/image";
import ArrowDown from "@/assets/icons/arrow-down.svg";
import grainImage from "@/assets/images/grain.jpg";
import StarIcon from "@/assets/icons/star.svg";
import { HeroOrbit } from "@/components/HeroOrbit";
import SparkleIcon from "@/assets/icons/sparkle.svg";
import { useState } from "react";
import { Modal } from "@/components/Modal";
import { SocialMediaLinks } from "@/components/SocialMedia";

export const HeroSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal = () => setIsModalOpen(true);

  return (
    <div className="py-44 md:py-48 lg:py-60 relative z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/70">
        {/* Background grain image */}
        <div
          className="absolute inset-0 -z-30 opacity-5"
          style={{ backgroundImage: `url(${grainImage.src})` }}
        ></div>
        {/* Hero Rings */}
        <div className="size-[620px] hero-ring"></div>
        <div className="size-[820px] hero-ring"></div>
        <div className="size-[1020px] hero-ring"></div>
        <div className="size-[1220px] hero-ring"></div>

        {/* Star and Sparkle Icons using HeroOrbit */}
        <HeroOrbit size={600} rotation={-72}>
          <StarIcon className="size-14 md:size-28 text-secondary" />
        </HeroOrbit>

        <HeroOrbit size={350} rotation={20}>
          <StarIcon className="size-6 md:size-12 text-secondary" />
        </HeroOrbit>

        <HeroOrbit size={390} rotation={98}>
          <StarIcon className="size-4 md:size-8 text-secondary" />
        </HeroOrbit>

        <HeroOrbit size={230} rotation={-14}>
          <SparkleIcon className="size-4 md:size-8 text-secondary/20" />
        </HeroOrbit>

        <HeroOrbit size={240} rotation={79}>
          <SparkleIcon className="size-2.5 md:size-5 text-secondary/20" />
        </HeroOrbit>

        <HeroOrbit size={330} rotation={178}>
          <SparkleIcon className="size-4 md:size-8 text-secondary/20" />
        </HeroOrbit>

        <HeroOrbit size={410} rotation={144}>
          <SparkleIcon className="size-7 md:size-14  text-secondary/20" />
        </HeroOrbit>

        <HeroOrbit size={420} rotation={85}>
          <div className="size-1.5 md:size-3 rounded-full bg-secondary/20"></div>
        </HeroOrbit>

        <HeroOrbit size={320} rotation={-41}>
          <div className="size-1 md:size-2 rounded-full bg-secondary/20"></div>
        </HeroOrbit>

        <HeroOrbit size={450} rotation={-5}>
          <div className="size-1.5 md:size-3 rounded-full bg-secondary/20"></div>
        </HeroOrbit>
      </div>

      {/* Content */}
      <div className="container">
        <div className="flex flex-col items-center">
          <Image src={Logo} alt="Cliquo Logo" className="size-[70px]" />
          <div className="bg-gray-950 border border-gray-800 items-center gap-4 rounded-lg px-4 py-1.5 inline-flex">
            <div className="bg-secondary size-2.5 rounded-full"></div>
            <div className="text-sm font-medium">Cliquo HQ</div>
          </div>
        </div>

        <h1 className="font-serif text-4xl text-center mt-8 tracking-wide">
          Connecting Brands with Influencers Effortlessly
        </h1>
        <p className="mt-4 text-center text-white/60">
          Discover and collaborate with the perfect influencers for your brand. Connect with like-minded influencers who will promote your products and services to their engaged followers.
        </p>

        <SocialMediaLinks />

        {/* Waitlist Section */}
        <div className="flex flex-col items-center mt-8 z-10" id="join-waitlist-section">
          <div className="inline-flex justify-center items-center gap-4 border border-white/15 px-6 h-auto py-3 rounded-xl">
            <span className="font-semibold">
              Join a community of top brands and influencers
            </span>
            <ArrowDown className="size-6" />
          </div>
          <div
            className="inline-flex items-center gap-4 mt-8 h-12 px-6 rounded-xl border border-white bg-white text-gray-900 cursor-pointer z-10"
            onClick={handleOpenModal}
          >
            <span className="font-semibold">Join our Waitlist</span>
            <span role="img" aria-label="ok hand emoji">👌</span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};
