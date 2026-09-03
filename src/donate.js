import React from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import PillButton from "./component/PillButton";
import CampaignCard from "./component/CampaignCard";
import { FaDonate, FaHandsHelping, FaGift } from "react-icons/fa";

const Donate = () => {
  return (
    <div>
      <Navbar />
      <section className="relative min-h-[42vh] md:min-h-[55vh] mx-[16px] md:mx-[30px] mt-[16px] rounded-3xl overflow-hidden flex flex-col justify-center">
        <img
          src="./asset/heart.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-deep/90 via-brand-blue-deep/80 to-brand-magenta-deep/85" />
        <div className="relative px-[24px] md:px-[60px] py-[32px]">
          <div className="mb-5">
            <Chip>Every Amount Helps</Chip>
          </div>
          <h1 className="font-display text-white text-[32px] md:text-[50px] leading-[1.1] max-w-[18ch]">
            Together we can fight cancer in Africa
          </h1>
        </div>
      </section>

      <section className="py-[60px] md:py-[80px] px-[16px] md:px-[30px]">
        <div className="flex justify-center mb-4">
          <Chip>Ways To Give</Chip>
        </div>
        <h2 className="font-display text-brand-ink text-[26px] md:text-[38px] text-center mb-12 md:mb-16">
          Your donation can change lives
        </h2>
        <div className="flex justify-center flex-wrap gap-5 max-w-[1180px] mx-auto">
          <div className="bg-slate-50 rounded-3xl text-center p-8 max-w-[340px]">
            <div className="h-[52px] w-[52px] mx-auto flex justify-center items-center rounded-full bg-white shadow-sm text-brand-blue text-[22px] mb-5">
              <FaDonate />
            </div>
            <h3 className="font-display text-[20px] text-brand-ink mb-2">
              Monetary
            </h3>
            <p className="text-gray-600 text-[14.5px] mb-5">
              You can donate money. Any amount donated will go a long way.
            </p>
            <PillButton to="/support" variant="outline">
              Donate Now
            </PillButton>
          </div>
          <div className="bg-slate-50 rounded-3xl text-center p-8 max-w-[340px]">
            <div className="h-[52px] w-[52px] mx-auto flex justify-center items-center rounded-full bg-white shadow-sm text-brand-magenta text-[22px] mb-5">
              <FaHandsHelping />
            </div>
            <h3 className="font-display text-[20px] text-brand-ink mb-2">
              Volunteer
            </h3>
            <p className="text-gray-600 text-[14.5px] mb-5">
              You can volunteer your time or expertise to make a difference.
            </p>
            <PillButton to="/support" variant="outline">
              Get Started
            </PillButton>
          </div>
          <div className="bg-slate-50 rounded-3xl text-center p-8 max-w-[340px]">
            <div className="h-[52px] w-[52px] mx-auto flex justify-center items-center rounded-full bg-white shadow-sm text-brand-gold-dark text-[22px] mb-5">
              <FaGift />
            </div>
            <h3 className="font-display text-[20px] text-brand-ink mb-2">
              Sponsorships
            </h3>
            <p className="text-gray-600 text-[14.5px] mb-5">
              You can sponsor a project, a cancer patient's healthcare, a
              research effort, or a campaign.
            </p>
            <PillButton to="/support" variant="outline">
              Donate Now
            </PillButton>
          </div>
        </div>
      </section>

      <section className="py-[20px] md:py-[40px] px-[16px] md:px-[30px]">
        <div className="flex justify-center mb-4">
          <Chip>Where It's Going</Chip>
        </div>
        <h2 className="font-display text-brand-ink text-[26px] md:text-[38px] text-center mb-12 md:mb-16">
          Active campaigns
        </h2>
        <div className="flex flex-col gap-6 max-w-[1000px] mx-auto">
          <CampaignCard
            tag="Capital Project"
            title="Donation for the construction of the hospital"
            goal="₦5,000,000,000"
            pct={20}
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/3B94BBCC-28E4-43B2-9148-26142B2A7A00.png-ps1milvxmw76e3izer49izqmis9i4mo1aaz9o9or52.jpg"
          />
          <CampaignCard
            tag="Equipment"
            title="Donation for the equipment and tools needed in the hospital"
            goal="₦7,000,000,000"
            pct={20}
            image="https://oncomhfoundation.org/wp-content/uploads/2022/07/2A5FB06D-5BD6-4353-8A51-FE75014A23B9.png-1.jpg"
            reverse
          />
          <CampaignCard
            tag="Operations"
            title="Donation for the running of the hospital and research centre for the next 5 years"
            goal="₦3,500,000,000"
            pct={10}
            image="./asset/scientist.jpg"
          />
          <CampaignCard
            tag="Research"
            title="Donation for research and campaign"
            goal="₦1,500,000,000"
            pct={10}
            image="https://oncomhfoundation.org/wp-content/uploads/2022/07/3D20AD18-6D5E-46AA-BB72-B71957E0501E.png-1.jpg"
            reverse
          />
        </div>
      </section>

      <section className="relative min-h-[50vh] md:min-h-[60vh] mx-[16px] md:mx-[30px] my-[60px] rounded-3xl overflow-hidden flex flex-col justify-center">
        <img
          src="./asset/nurselady.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-magenta-deep/85" />
        <div className="relative text-center px-[16px] py-[32px] text-white">
          <p className="font-display text-[24px] md:text-[38px] mb-4">
            Donate your time. Become a volunteer.
          </p>
          <p className="w-[90%] md:w-[60%] mx-auto text-[16px] md:text-[19px] text-gray-100 mb-8">
            Together we can change the world.
          </p>
          <div className="flex justify-center">
            <PillButton to="/support" variant="gold">
              Join Today
            </PillButton>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Donate;
