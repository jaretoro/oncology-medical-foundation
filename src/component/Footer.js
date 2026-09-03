import React from "react";
import { Link } from "react-router-dom";
import { SocialIcon } from "react-social-icons";

const Footer = () => {
  return (
    <div className="px-[16px] md:px-[30px] pb-[16px]">
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deep via-brand-blue-deep to-brand-magenta-deep rounded-3xl px-[24px] md:px-[50px] pt-[50px] md:pt-[70px] pb-[24px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 pb-10 border-b border-white/15 gap-10">
          <div className="flex flex-col min-w-0 md:col-span-1">
            <img
              src="./asset/oncologyLogo.svg"
              alt=""
              className="h-[46px] mb-4 bg-white rounded-xl p-1.5 w-fit"
            />
            <h3 className="text-white text-[15px] font-semibold mb-2">
              Stay in the loop
            </h3>
            <div className="flex min-w-0 rounded-full bg-white/10 p-1 mb-4">
              <input
                className="flex-1 min-w-0 bg-transparent px-3 text-white text-[14px] placeholder:text-gray-400 focus:outline-none"
                type="email"
                placeholder="Email address"
              />
              <button className="shrink-0 text-brand-ink bg-brand-gold hover:bg-brand-gold-dark rounded-full text-[13px] font-semibold px-4 py-2">
                Subscribe
              </button>
            </div>
            <div className="flex flex-row gap-1">
              <SocialIcon
                url="https://facebook.com"
                bgColor="transparent"
                fgColor="white"
                style={{ height: 26, width: 26 }}
              />
              <SocialIcon
                url="https://twitter.com"
                bgColor="transparent"
                fgColor="white"
                style={{ height: 26, width: 26 }}
              />
              <SocialIcon
                url="https://pinterest.com"
                bgColor="transparent"
                fgColor="white"
                style={{ height: 26, width: 26 }}
              />
              <SocialIcon
                url="https://linkedin.com"
                bgColor="transparent"
                fgColor="white"
                style={{ height: 26, width: 26 }}
              />
            </div>
          </div>
          <div>
            <h3 className="text-white text-[13px] uppercase tracking-wide font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5 text-gray-300 text-[14.5px]">
              <Link to="/event">
                <li className="hover:text-white transition-colors">Events</li>
              </Link>
              <Link to="/allblog">
                <li className="hover:text-white transition-colors">News</li>
              </Link>
              <Link to="/support">
                <li className="hover:text-white transition-colors">
                  Get Involved
                </li>
              </Link>
              <Link to="/team">
                <li className="hover:text-white transition-colors">About</li>
              </Link>
              <Link to="/donate">
                <li className="hover:text-white transition-colors">Donate</li>
              </Link>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-[13px] uppercase tracking-wide font-semibold mb-4">
              About Us
            </h3>
            <ul className="flex flex-col gap-2.5 text-gray-300 text-[14.5px]">
              <li className="hover:text-white transition-colors">Press Kit</li>
              <Link to="/event">
                <li className="hover:text-white transition-colors">Event</li>
              </Link>
              <Link to="/donate">
                <li className="hover:text-white transition-colors">
                  Volunteering
                </li>
              </Link>
              <Link to="/support">
                <li className="hover:text-white transition-colors">FAQs</li>
              </Link>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-[13px] uppercase tracking-wide font-semibold mb-4">
              Country
            </h3>
            <ul className="flex flex-col gap-2.5 text-gray-300 text-[14.5px]">
              <li>Nigeria</li>
              <li>United Kingdom</li>
            </ul>
          </div>
        </div>
        <div className="pt-5 text-[12px] text-gray-400">
          <p>
            Copyright © {new Date().getFullYear()} Oncology Medical
            Facilities and Health Foundation
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
