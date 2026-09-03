import React from "react";
import Navbar from "./component/Navbar";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/effect-fade";
import { EffectFade, Autoplay, Pagination, Navigation } from "swiper/modules";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import {
  FaNetworkWired,
  FaHeartbeat,
  FaChartLine,
  FaStethoscope,
} from "react-icons/fa";
import { PiNotepadBold } from "react-icons/pi";
import { BiSolidBuildingHouse } from "react-icons/bi";
import { IoRibbonOutline } from "react-icons/io5";
import CountUp from "react-countup";
import "swiper/css/pagination";
import Footer from "./component/Footer";
import ScrollAnimation from "react-animate-on-scroll";
import Blog from "./component/blogs";
import BrandMotif from "./component/BrandMotif";
import SafeImage from "./component/SafeImage";
import SoftBlobs from "./component/SoftBlobs";
import Chip from "./component/Chip";
import PillButton from "./component/PillButton";
import YouTubeFacade from "./component/YouTubeFacade";

const Home = () => {
  return (
    <div>
      <Navbar />
      <section className="relative overflow-hidden bg-brand-blue-light px-[16px] md:px-[30px] pt-[50px] md:pt-[80px] pb-[50px] md:pb-[70px]">
        <SoftBlobs />
        <div className="relative max-w-[880px] mx-auto text-center mb-[50px] md:mb-[64px]">
          <div className="flex justify-center mb-6">
            <Chip>Oncology Medical Facilities &amp; Health Foundation</Chip>
          </div>
          <h1 className="font-display text-brand-ink text-[32px] md:text-[50px] lg:text-[56px] leading-[1.12] mb-7">
            <span className="text-brand-blue-dark">Fighting cancer</span>
            <span className="inline-flex mx-2 md:mx-3 h-[0.95em] w-[0.95em] items-center justify-center rounded-full bg-brand-magenta text-white text-[0.4em] align-middle translate-y-[-0.1em]">
              <IoRibbonOutline />
            </span>
            <span className="text-brand-magenta-dark">restoring hope</span>
            <br className="hidden md:block" /> across Africa
          </h1>
          <p className="text-gray-600 text-[16px] md:text-[19px] max-w-[56ch] mx-auto mb-9">
            We fund treatment, run cancer awareness programmes, and are
            building Nigeria's first world-class oncology research centre —
            because too many people are losing this fight to a lack of
            access, not a lack of hope.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <PillButton to="/support" variant="gold">
              Support Us
            </PillButton>
            <PillButton to="/stories" variant="outline">
              Read Our Stories
            </PillButton>
          </div>
        </div>

        <div className="relative max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          <div className="md:col-span-1 bg-brand-blue-deep rounded-3xl p-6 flex flex-col justify-between min-h-[210px]">
            <CountUp
              end={2178}
              duration={2.5}
              enableScrollSpy
              className="font-display text-white text-[32px] md:text-[36px] block"
            />
            <p className="text-gray-300 text-[14px] mt-2">
              People supported directly with funding, monitoring, and
              professional networking.
            </p>
          </div>
          <Link
            to="/stories"
            className="md:col-span-1 bg-brand-magenta-light rounded-3xl overflow-hidden ring-1 ring-black/5 flex flex-col hover:ring-brand-magenta/40 transition-colors"
          >
            <img
              src="./asset/happyChild.jpg"
              alt=""
              className="h-[150px] w-full object-cover"
            />
            <div className="p-6">
              <p className="font-display text-brand-ink text-[19px] mb-1">
                Our Cancer Stories
              </p>
              <p className="text-brand-magenta-dark text-[14px]">
                Real accounts from the families we've walked alongside →
              </p>
            </div>
          </Link>
          <div className="md:col-span-1 bg-brand-gold-light rounded-3xl p-6 flex flex-col justify-between min-h-[210px]">
            <CountUp
              end={10674}
              duration={2.5}
              enableScrollSpy
              className="font-display text-brand-ink text-[32px] md:text-[36px] block"
            />
            <p className="text-brand-ink/70 text-[14px] mt-2">
              People sensitized through school and community awareness
              programmes.
            </p>
          </div>
          <div className="md:col-span-2 bg-white rounded-3xl overflow-hidden ring-1 ring-black/5 grid grid-cols-1 sm:grid-cols-2">
            <div className="p-6 flex flex-col justify-center">
              <p className="font-display text-brand-ink text-[20px] md:text-[22px] mb-3">
                150 acres acquired for our research &amp; treatment campus
              </p>
              <PillButton to="/donate" variant="outline" icon="→">
                See the project
              </PillButton>
            </div>
            <img
              src="./asset/scientist.jpg"
              alt=""
              className="h-[180px] sm:h-full w-full object-cover"
            />
          </div>
          <div className="md:col-span-1 relative rounded-3xl overflow-hidden min-h-[210px]">
            <img
              src="./asset/nurselady.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-magenta-deep/55 flex items-end p-6">
              <p className="text-white font-display text-[18px]">
                Meet the team behind the work
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-[70px] md:py-[100px] px-[16px] md:px-[30px] bg-brand-ink">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <Chip tone="text-brand-ink">The Scale Of It</Chip>
            <h2 className="font-display text-white text-[28px] md:text-[38px] leading-[1.2] mt-5 mb-5">
              Cancer is killing our loved ones — and survival often comes
              down to how early it's caught.
            </h2>
            <p className="text-gray-400 text-[15px] md:text-[16px] max-w-[52ch]">
              Five-year survival rates when detected and treated early,
              across the cancers we see most often in the communities we
              serve.
            </p>
          </div>
          <ul className="flex flex-col gap-5">
            {[
              { label: "Cervical Cancer", pct: 90, tone: "bg-brand-magenta" },
              { label: "Breast Cancer", pct: 90, tone: "bg-brand-blue" },
              { label: "Lung Cancer", pct: 75, tone: "bg-brand-gold" },
              { label: "Prostate Cancer", pct: 95, tone: "bg-brand-blue-dark" },
              { label: "Lymphoma", pct: 85, tone: "bg-brand-magenta-dark" },
            ].map((row) => (
              <li key={row.label}>
                <div className="flex justify-between items-baseline mb-2">
                  <p className="text-white text-[15px]">{row.label}</p>
                  <p className="text-gray-400 text-[13px] font-display">
                    {row.pct}%
                  </p>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 relative overflow-hidden">
                  <ScrollAnimation animateIn="animate__zoomInLeft">
                    <div
                      className={`h-2 rounded-full ${row.tone}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </ScrollAnimation>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] bg-white">
        <ScrollAnimation animateIn="animate__fadeInUp">
          <p className="font-display text-[22px] md:text-[32px] text-center text-brand-ink w-[90%] md:w-[70%] mx-auto leading-[1.3]">
            "Everyday, we hear about tragic stories of a child, a father, a
            mother or a great leader lost to cancer."
          </p>
        </ScrollAnimation>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-slate-50">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <Chip>The Challenge</Chip>
            <p className="font-display text-brand-ink text-[24px] md:text-[30px] leading-[1.3] mt-5 mb-5">
              Cancer is a leading cause of death worldwide — and Nigeria
              faces it with almost none of the infrastructure it needs.
            </p>
            <p className="text-[15px] md:text-[16px] text-gray-600">
              Cancer accounts for 7.6 million deaths worldwide (about 13% of
              all deaths), projected to rise to 13.1 million by 2030
              (Globocan 2020). In Nigeria alone, about 10,000 cancer deaths
              are recorded annually while 250,000 new cases are recorded
              yearly. The World Health Organization has flagged the alarming
              shortage of functional cancer control plans across
              sub-Saharan Africa, despite the scale of harm it causes.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden">
            <img
              src="./asset/bloodbag.jpg"
              alt=""
              className="w-full h-[280px] md:h-[380px] object-cover"
            />
          </div>
        </div>
      </section>
      <section className="px-[16px] py-[70px] md:py-[100px] bg-brand-blue-deep relative overflow-hidden">
        <img
          src="./asset/cells.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-brand-blue-deep/85" />
        <BrandMotif className="absolute inset-0 w-full h-full" opacity={0.09} id="fighting-motif" />
        <div className="relative flex justify-center mb-6">
          <Chip>How We're Fighting Cancer</Chip>
        </div>
        <p className="relative font-display text-[26px] md:text-[42px] text-white text-center mb-3">
          We're building a world-class oncology and research centre in
          Nigeria for Africa
        </p>
        <Swiper
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          effect={"fade"}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[EffectFade, Autoplay, Pagination, Navigation]}
          className="relative mySwiper max-w-[805px] rounded-3xl overflow-hidden h-full mt-[40px] md:mt-[60px]"
        >
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/3B94BBCC-28E4-43B2-9148-26142B2A7A00.png-ps1milvxmw76e3izer49izqmis9i4mo1aaz9o9or52.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/12C54768-F144-474A-A828-2DD7B6041E81.png-ps1mik09984lqvlppqb0e07pc0irp8gkm1oapprjhi.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/C6953836-E403-4033-9032-F94D54ACF52F.png-ps1mii4kvk213nog0phr90os58s19u93xsdbr5ubty.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
        </Swiper>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-white">
        <div className="max-w-[1180px] mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-14 border-t border-black/10 pt-10 mb-4">
            <div>
              <Chip>How We'll Get There</Chip>
            </div>
            <p className="font-display text-brand-ink text-[24px] md:text-[32px] leading-[1.25]">
              Four goals guide every programme, every naira, and every
              partnership we take on.
            </p>
          </div>
          <ul className="grid md:grid-cols-2 gap-x-14">
            {[
              {
                n: "01",
                title: "Reduce cancer incidence",
                body: "Cut the number of new cancer cases through prevention and early-detection outreach.",
              },
              {
                n: "02",
                title: "Reduce mortality",
                body: "Get patients to appropriate, timely treatment before their cancer becomes unmanageable.",
              },
              {
                n: "03",
                title: "Improve access",
                body: "Bring cancer services closer to home for communities across Nigeria and sub-Saharan Africa.",
              },
              {
                n: "04",
                title: "Improve quality of life",
                body: "Support patients living with cancer, not just those we're able to cure.",
              },
            ].map((goal) => (
              <ScrollAnimation animateIn="animate__fadeInUp" key={goal.n}>
                <li className="flex gap-5 items-start border-t border-black/10 py-7">
                  <span className="font-display text-gray-300 text-[36px] leading-none">
                    {goal.n}
                  </span>
                  <div>
                    <h3 className="font-display text-brand-ink text-[19px] mb-1.5">
                      {goal.title}
                    </h3>
                    <p className="text-gray-500 text-[15px]">{goal.body}</p>
                  </div>
                </li>
              </ScrollAnimation>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-white">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex justify-center mb-6">
            <Chip>What We Actually Do</Chip>
          </div>
          <h2 className="font-display text-brand-ink text-[26px] md:text-[36px] text-center mb-12 md:mb-16">
            Our Objectives
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {[
              {
                icon: <IoMdCheckmarkCircleOutline />,
                title: "Diagnosis & Treatment",
                body: "To build and manage a top ranged oncology and medical diagnostics and treatment facility.",
              },
              {
                icon: <FaChartLine />,
                title: "Health Insurance",
                body: "To institute a transparent health insurance system for cancer screening, diagnosis and treatment.",
              },
              {
                icon: <FaHeartbeat />,
                title: "Research & Training",
                body: "To undertake and collaborate on cancer research and facilitate the training of oncology medical professionals.",
              },
              {
                icon: <FaNetworkWired />,
                title: "Networking",
                body: "To network with resourceful cancer centers across the world.",
              },
              {
                icon: <BiSolidBuildingHouse />,
                title: "Enlightenment",
                body: "To conduct enlightenment programmes for the societies we serve.",
              },
              {
                icon: <PiNotepadBold />,
                title: "Government Engagement",
                body: "To engage the government on effective health and environmental policies.",
              },
            ].map((item, i) => (
              <li
                key={item.title}
                className={`bg-slate-50 rounded-3xl p-6 transition-colors ${
                  i % 2 === 0
                    ? "hover:bg-brand-blue-light"
                    : "hover:bg-brand-magenta-light"
                }`}
              >
                <div
                  className={`h-[46px] w-[46px] flex justify-center items-center rounded-full bg-white text-[20px] mb-4 shadow-sm ${
                    i % 2 === 0 ? "text-brand-blue" : "text-brand-magenta"
                  }`}
                >
                  {item.icon}
                </div>
                <h3 className="font-display text-[18px] text-brand-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-[14.5px]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-slate-50">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <ul className="flex flex-col gap-5 order-2 md:order-1">
            <li className="bg-white rounded-3xl p-6 flex gap-4">
              <FaStethoscope className="text-brand-magenta text-[22px] shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-[19px] text-brand-ink mb-1.5">
                  Our Vision
                </h3>
                <p className="text-gray-600 text-[14.5px]">
                  To establish a world-class research-based cancer hospital
                  and fertility centre, and institute a sustainable support
                  programme for cancer and fertility patients across Nigeria
                  and Africa.
                </p>
              </div>
            </li>
            <li className="bg-white rounded-3xl p-6 flex gap-4">
              <FaHeartbeat className="text-brand-magenta text-[22px] shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-[19px] text-brand-ink mb-1.5">
                  Our Mission
                </h3>
                <p className="text-gray-600 text-[14.5px]">
                  To bring cure, joy, and possibility to the rich and the
                  poor alike, who experience avoidable death for lack of good
                  health facilities, trained personnel, and a conducive
                  recuperating environment.
                </p>
              </div>
            </li>
          </ul>
          <div className="order-1 md:order-2 rounded-3xl overflow-hidden bg-brand-blue-light">
            <img
              loading="lazy"
              src="./asset/blackDoctor.jpg"
              alt="A doctor consulting with a patient"
              className="w-full h-[300px] md:h-[380px] object-cover"
            />
          </div>
        </div>
      </section>
      <section className="relative min-h-[45vh] md:min-h-[50vh] mx-[16px] md:mx-[30px] my-[40px] md:my-[60px] rounded-3xl overflow-hidden flex flex-col justify-center">
        <SafeImage
          src="https://oncomhfoundation.org/wp-content/uploads/2022/07/2A5FB06D-5BD6-4353-8A51-FE75014A23B9.png-1.jpg"
          loading="lazy"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-blue-deep/75" />
        <div className="relative text-center z-10 text-white py-[24px] px-[16px]">
          <p className="font-display text-[24px] md:text-[38px] mb-5">
            The Project
          </p>
          <p className="w-[90%] md:w-[65%] mx-auto text-[15px] md:text-[17px] text-gray-100">
            This is not a profit-making initiative. It exists to bring joy,
            cure, and possibility to the rich and poor alike, who face
            avoidable deaths for lack of good health facilities — by
            training disciplined personnel and providing conducive
            recuperating environments.
          </p>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-slate-50">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex justify-center mb-10 md:mb-14">
            <Chip>What We're Building</Chip>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {[
              {
                img: "https://oncomhfoundation.org/wp-content/uploads/2022/07/mri-g9bbf54628_1280.jpg",
                label: "A Clinical Diagnostic and Oncology Centre",
              },
              {
                img: "https://oncomhfoundation.org/wp-content/uploads/2022/07/C7118D40-BAAC-4B51-B023-2002189FBF21.pnggf_.jpg",
                label: "A Standard ICU (Intensive Care Unit)",
              },
              {
                img: "https://oncomhfoundation.org/wp-content/uploads/2022/07/2A5FB06D-5BD6-4353-8A51-FE75014A23B9.png-1.jpg",
                label: "A Standard Operating Theater for Special Surgeries",
              },
              {
                img: "https://oncomhfoundation.org/wp-content/uploads/2022/07/9B65F09B-0133-48BD-BE64-C0516B1577A3.png.jpg",
                label: "A Recuperation Ward",
              },
              {
                img: "https://oncomhfoundation.org/wp-content/uploads/2022/07/3A9E7F1C-113B-4882-ADDA-44A0C5EED808.png.jpg",
                label: "A Fertility Clinic",
              },
              {
                img: "https://oncomhfoundation.org/wp-content/uploads/2022/07/3D20AD18-6D5E-46AA-BB72-B71957E0501E.png-1.jpg",
                label: "Research & Development Centre",
              },
            ].map((facility) => (
              <li
                key={facility.label}
                className="bg-white rounded-3xl overflow-hidden ring-1 ring-black/5"
              >
                <SafeImage
                  className="h-[160px] w-full object-cover"
                  src={facility.img}
                  alt={facility.label}
                />
                <div className="py-5 px-5">
                  <p className="text-brand-ink text-[15px]">{facility.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-white">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="rounded-3xl overflow-hidden">
            <img
              src="./asset/nurselady.jpg"
              alt=""
              className="w-full h-[280px] md:h-[380px] object-cover"
            />
          </div>
          <div>
            <Chip people>The Difference It Makes</Chip>
            <ul className="flex flex-col gap-7 mt-6">
              <li className="border-t border-black/10 pt-6">
                <p className="font-display text-brand-ink text-[18px] mb-2">
                  Closing the access gap
                </p>
                <p className="text-gray-600 text-[14.5px]">
                  Addressing and mitigating the disparities of geography,
                  access, risk factors and health services integration that
                  adversely impact cancer control outcomes for citizens.
                </p>
              </li>
              <li className="border-t border-black/10 pt-6">
                <p className="font-display text-brand-ink text-[18px] mb-2">
                  Building for the long term
                </p>
                <p className="text-gray-600 text-[14.5px]">
                  A world-class, research-based cancer hospital and fertility
                  centre, with a sustainable support programme for cancer and
                  fertility patients across Nigeria and Africa.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-slate-50">
        <div className="flex justify-center mb-8">
          <Chip>Progress So Far</Chip>
        </div>
        <h2 className="font-display text-brand-ink text-[24px] md:text-[36px] mb-10 md:mb-14 text-center">
          Work already in progress
        </h2>

        <Swiper
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          // effect={"fade"}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[EffectFade, Autoplay, Pagination, Navigation]}
          className="mySwiper w-full md:w-[70%] mx-auto h-[300px] md:h-[400px] rounded-3xl overflow-hidden"
        >
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2023/08/IMG-20230801-WA0010-1024x768.jpg"
              alt=""
              className=" w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2023/08/IMG-20230801-WA0006-1024x768.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2023/08/IMG-20230801-WA0009-1024x768.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2023/08/IMG-20230801-WA0011-1024x768.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2023/08/IMG-20230801-WA0008-1024x768.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2023/08/IMG-20230801-WA0014-1024x768.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
        </Swiper>

        <ul className="mt-[40px] md:mt-[50px] gap-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {[
            { end: 150, label: "Acres Of Land Acquired" },
            { end: 10674, label: "People Sensitized" },
            { end: 64566380, label: "Naira Raised" },
            { end: 2178, label: "People Supported" },
          ].map((stat) => (
            <li
              key={stat.label}
              className="bg-white rounded-3xl p-6 text-center ring-1 ring-black/5"
            >
              <CountUp
                end={stat.end}
                duration={2.75}
                enableScrollSpy={true}
                className="font-display text-[26px] md:text-[32px] text-brand-blue-dark block"
              />
              <p className="text-gray-500 text-[13px] uppercase tracking-wide mt-2">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-white">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <Chip people>Where It Started</Chip>
            <h2 className="font-display text-brand-ink text-[22px] md:text-[28px] leading-[1.35] mt-5 mb-5">
              Project inspired through a life-changing experience of a
              cancer survivor.
            </h2>
            <p className="text-gray-600 text-[15px]">
              The project was conceived out of the need to give back after a
              life-changing experience with cancer. As a diagnosed patient
              who has been in and out of the best health institutions in
              Europe and America, it is heart-rending to know that while I
              had the opportunity to access the best treatment abroad, my
              late elder brother — trained in the UK from first degree to
              PhD level at Lancaster University — was diagnosed with lung
              cancer in Nigeria. Two years later, he lost the battle.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden bg-brand-magenta-light flex justify-center items-center p-6">
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/07/Oncologycentreed-1024x925.png"
              alt=""
              className="h-[280px] md:h-[360px]"
            />
          </div>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-slate-50">
        <div className="flex justify-center mb-6">
          <Chip people>On The Ground</Chip>
        </div>
        <h2 className="font-display text-brand-ink text-[24px] md:text-[36px] mb-10 md:mb-14 text-center">
          Our Awareness Programmes
        </h2>
        <Swiper
          slidesPerView={3}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          // effect={"fade"}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[EffectFade, Autoplay, Pagination, Navigation]}
          className="mySwiper w-full md:w-[70%] mx-auto h-[200px] rounded-3xl overflow-hidden"
        >
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/11/IMG_20210223_104036-150x150.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/11/IMG_20210223_114003_resized_20220721_023617762-150x150.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/11/IMG_20210223_113958_resized_20220721_023618431-150x150.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/11/IMG_20221013_132346-150x150.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/11/IMG_20221013_130927-150x150.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/11/IMG-20221020-WA0004-150x150.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <SafeImage
              src="https://oncomhfoundation.org/wp-content/uploads/2022/11/IMG-20221020-WA0010-150x150.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
        </Swiper>

        <div className="w-full flex justify-center mt-[40px]">
          <PillButton to="/event" variant="solid">
            Explore
          </PillButton>
        </div>
      </section>
      <section className="py-[60px] md:py-[90px] px-[16px] md:px-[30px] bg-white">
        <div className="flex justify-center mb-6">
          <Chip people>Meet The Voices</Chip>
        </div>
        <h2 className="font-display text-brand-ink text-[24px] md:text-[36px] mb-10 md:mb-14 text-center">
          Hear From Some of Our Team Members
        </h2>

        <div className="max-w-[1180px] mx-auto flex justify-center sm:justify-between gap-5 flex-wrap items-start">
          {[
            {
              videoId: "qw1zBaCNocw",
              name: "Mrs Abiola Adetoro",
              role: "Executive Director",
            },
            {
              videoId: "yodBOifGD0s",
              name: "Mrs Yetunde Adenusi",
              role: "Counselor",
            },
            {
              videoId: "gWptlrc2h6A",
              name: "Mr Omiwole Olutola",
              role: "Researcher",
            },
            {
              videoId: "B1T-EgTQ7eU",
              name: "Miss Aisha Amuludun",
              role: "Programme Director",
            },
          ].map((member) => (
            <div
              key={member.name}
              className="max-w-[300px] rounded-3xl overflow-hidden ring-1 ring-black/5 bg-white"
            >
              <YouTubeFacade videoId={member.videoId} title={member.name} />
              <div className="py-5 px-3 w-full text-center">
                <p className="font-display text-[16px] text-brand-ink">
                  {member.name}
                </p>
                <p className="text-gray-500 text-[14px]">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative min-h-[45vh] md:min-h-[55vh] mx-[16px] md:mx-[30px] my-[16px] rounded-3xl overflow-hidden flex flex-col justify-center">
        <img
          src="./asset/heart.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-magenta-deep/90 via-brand-magenta-deep/85 to-brand-blue-deep/90" />
        <div className="relative text-center py-[48px] md:py-[80px] px-[16px] text-white">
          <p className="font-display text-[24px] md:text-[38px] mb-5">
            We Need Your Help!
          </p>
          <ScrollAnimation animateIn="animate__fadeInUp">
            <p className="text-[16px] md:text-[19px] mb-8 md:w-[80%] lg:w-[70%] mx-auto text-gray-100">
              Cancer poses a threat to the peaceful existence of humanity,
              especially people in Africa. We need your support to rescue and
              help the people battling cancer across Africa.
            </p>
          </ScrollAnimation>
          <div className="w-full flex justify-center">
            <PillButton to="/support" variant="gold">
              Support
            </PillButton>
          </div>
        </div>
      </section>
      <div></div>
      <Blog />
      <Footer />
    </div>
  );
};

export default Home;
