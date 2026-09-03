import React from "react";
import Navbar from "./component/Navbar";
import { SocialIcon } from "react-social-icons";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import PillButton from "./component/PillButton";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div>
      <Navbar />
      <section className="relative min-h-[38vh] md:min-h-[46vh] mx-[16px] md:mx-[30px] mt-[16px] rounded-3xl overflow-hidden flex flex-col justify-center">
        <img
          src="./asset/blackDoctor.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-blue-deep/75" />
        <div className="relative px-[24px] md:px-[60px] py-[32px]">
          <div className="mb-5">
            <Chip>We'd Love To Hear From You</Chip>
          </div>
          <h1 className="font-display text-white text-[32px] md:text-[46px] leading-[1.1] mb-3 max-w-[14ch]">
            Contact Us
          </h1>
          <p className="text-gray-200 text-[15px] md:text-[17px] max-w-[50ch]">
            Reach out for support, partnership, or to learn more about our
            work.
          </p>
        </div>
      </section>

      <section className="py-[50px] md:py-[70px] px-[16px] md:px-[30px]">
        <div className="max-w-[720px] mx-auto bg-gradient-to-br from-brand-blue-deep via-brand-blue-deep to-brand-magenta-deep rounded-3xl text-white text-center py-[40px] md:py-[56px] px-[24px]">
          <div className="flex justify-center mb-5">
            <Chip>Bank Transfer</Chip>
          </div>
          <p className="font-display text-[22px] md:text-[28px] mb-4">
            Oncology Medical Facilities and Health Foundation
          </p>
          <div className="flex justify-center gap-10 flex-wrap">
            <div>
              <p className="text-gray-300 text-[12px] uppercase tracking-wide mb-1">
                Account Number
              </p>
              <p className="font-display text-[20px] md:text-[22px]">
                2041051764
              </p>
            </div>
            <div>
              <p className="text-gray-300 text-[12px] uppercase tracking-wide mb-1">
                Bank
              </p>
              <p className="font-display text-[20px] md:text-[22px]">
                First Bank
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[30px] md:py-[50px] px-[16px] md:px-[30px]">
        <div className="max-w-[1180px] mx-auto flex flex-col md:flex-row gap-6 md:gap-10 items-stretch">
          <div className="bg-white rounded-3xl ring-1 ring-black/5 p-6 md:p-8 w-full md:w-[55%]">
            <h3 className="font-display text-brand-ink text-[24px] md:text-[28px] mb-6">
              Send Us a Message
            </h3>
            <form
              action="mailto:info@oncomhfoundation.org"
              method="post"
              encType="text/plain"
              className="flex flex-col gap-3"
            >
              <input
                name="Name"
                placeholder="Name"
                type="text"
                required
                className="py-3 px-4 rounded-xl bg-slate-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
              <input
                name="Email"
                placeholder="Email"
                type="email"
                required
                className="py-3 px-4 rounded-xl bg-slate-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
              <input
                name="Subject"
                placeholder="Subject"
                type="text"
                className="py-3 px-4 rounded-xl bg-slate-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
              <textarea
                name="Message"
                placeholder="Your thoughts"
                rows={4}
                className="py-3 px-4 rounded-xl bg-slate-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue resize-none"
              />
              <div className="mt-2">
                <PillButton variant="solid" type="submit" icon="✉">
                  Send Message
                </PillButton>
              </div>
            </form>

            <div className="flex flex-row gap-3 justify-center mt-8 mb-2">
              <SocialIcon
                url="https://facebook.com"
                bgColor="transparent"
                fgColor="#0098DA"
                style={{ height: 26, width: 26 }}
              />
              <SocialIcon
                url="https://twitter.com"
                bgColor="transparent"
                fgColor="#0098DA"
                style={{ height: 26, width: 26 }}
              />
              <SocialIcon
                url="https://pinterest.com"
                bgColor="transparent"
                fgColor="#0098DA"
                style={{ height: 26, width: 26 }}
              />
            </div>
            <p className="text-center text-gray-500 text-[13px]">
              Follow us here
            </p>
          </div>

          <div className="w-full md:w-[45%] flex flex-col gap-4">
            <div className="bg-slate-50 rounded-3xl p-6 flex gap-4 items-start">
              <div className="h-[42px] w-[42px] shrink-0 flex justify-center items-center rounded-full bg-white shadow-sm text-brand-magenta text-[18px]">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="font-display text-brand-ink text-[17px] mb-1">
                  Visit Us
                </h4>
                <p className="text-gray-600 text-[14.5px]">
                  63, Ejirin Road Ijebu Ode Ogun State
                </p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-3xl p-6 flex gap-4 items-start">
              <div className="h-[42px] w-[42px] shrink-0 flex justify-center items-center rounded-full bg-white shadow-sm text-brand-magenta text-[18px]">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="font-display text-brand-ink text-[17px] mb-1">
                  Email Us
                </h4>
                <p className="text-gray-600 text-[14.5px]">
                  info@oncomhfoundation.org
                </p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-3xl p-6 flex gap-4 items-start">
              <div className="h-[42px] w-[42px] shrink-0 flex justify-center items-center rounded-full bg-white shadow-sm text-brand-magenta text-[18px]">
                <FaPhoneAlt />
              </div>
              <div>
                <h4 className="font-display text-brand-ink text-[17px] mb-1">
                  Give Us a Call
                </h4>
                <p className="text-gray-600 text-[14.5px]">
                  +2348039189369
                </p>
                <p className="text-gray-600 text-[14.5px]">
                  +2348034710027
                </p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden flex-1 min-h-[160px]">
              <iframe
                loading="lazy"
                src="https://maps.google.com/maps?q=63%20Ejirin%20Road%20Ijebu%20Ode%20Ogun%20State&#038;t=m&#038;z=14&#038;output=embed&#038;iwloc=near"
                title="63 Ejirin Road Ijebu Ode Ogun State"
                aria-label="63 Ejirin Road Ijebu Ode Ogun State"
                className="w-full h-full min-h-[160px]"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
