import React from 'react';
import { FaInstagram, FaLinkedin, FaYoutube, FaTiktok, FaFacebookF } from 'react-icons/fa';

export const SocialMediaLinks = () => {
  const socialLinks = [
    { name: 'Instagram', url: 'https://www.instagram.com/cliquo_hq', icon: FaInstagram },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/cliquohq', icon: FaLinkedin },
    { name: 'YouTube', url: 'https://www.youtube.com/@cliquohq', icon: FaYoutube },
    { name: 'TikTok', url: 'https://www.tiktok.com/@cliquohq', icon: FaTiktok },
    { name: 'Facebook', url: 'https://web.facebook.com/profile.php?id=61561912362536', icon: FaFacebookF },
  ];

  return (
    <div className="flex gap-6 mt-12 justify-center">
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex justify-center items-center w-12 h-12 text-xl text-white/70 bg-gray-800 rounded-full transition transform duration-300 hover:text-white hover:bg-secondary hover:scale-110"
          >
            <Icon className="group-hover:animate-pulse" />
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full opacity-0 text-sm text-white bg-black rounded-md px-2 py-1 group-hover:opacity-100 group-hover:translate-y-2 transition-all duration-300">
              {link.name}
            </span>
          </a>
        );
      })}
    </div>
  );
};
