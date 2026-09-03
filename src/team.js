import React from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import TeamMemberCard from "./component/TeamMemberCard";

const Team = () => {
  return (
    <div>
      <Navbar />
      <section className="relative min-h-[34vh] md:min-h-[40vh] mx-[16px] md:mx-[30px] mt-[16px] rounded-3xl overflow-hidden bg-brand-magenta-deep flex flex-col justify-center px-[24px] md:px-[60px] py-[40px]">
        <div className="mb-5">
          <Chip people>The People Behind The Work</Chip>
        </div>
        <h1 className="font-display text-white text-[32px] md:text-[48px] leading-[1.1]">
          Our Team
        </h1>
      </section>

      <section className="py-[60px] md:py-[80px] px-[16px] md:px-[30px]">
        <div className="flex justify-center mb-10 md:mb-14">
          <Chip people>Board Of Trustees</Chip>
        </div>

        <ul className="flex flex-col gap-6 max-w-[900px] mx-auto">
          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/WhatsApp-Image-2022-11-22-at-12.50.08-PM-py3rnmni068cf9hh694xrhngt4eyic112fsd8ed6cw.jpeg"
            name="Prince Adeyemi Adefulu, MFR"
            extra={
              <>
                <p className="mb-3">
                  The partnership also undertook the publication of nearly
                  twenty state laws and several law texts. It is the largest
                  publisher of state laws in the history of Nigeria. A
                  consummate businessman, professional and administrator, he
                  has served on the board of several companies including
                  Gateway Bank Plc and Odade Investments Ltd. A past National
                  President of the University of Lagos Alumni Association, he
                  is also a past President and Chairman of Council of the
                  Nigerian-British Chamber of Commerce. For over two years he
                  represented Africa on the board of the Global Accreditation
                  Board of the British Chamber of Commerce in London.
                </p>
                <p>
                  He currently chairs the board of GraceCo Industries Ltd, a
                  fast-growing Nigerian food and snacks company, Funmi Stores
                  Nigeria Ltd, a distribution company, and The Green Acre
                  Ranch. He is also Chairman of Council of the Tai Solarin
                  College of Education, Omu, Ijebu. A public-spirited man with
                  a sharp social conscience, he was awarded the Gold Award of
                  the Council of the University of Lagos in 1991 for his
                  "meritorious services to the University of Lagos" on the
                  30th anniversary of the university. He is a Fellow of the
                  Institute of Chartered Secretaries (ICSAN). In 2008 he was
                  conferred with the national honour of Member of the Order
                  of the Federal Republic (MFR) by President Yar'Adua for his
                  contribution to the development of Nigerian laws and other
                  public services. He is a committed family man who has been
                  happily married for nearly 50 years to his childhood love,
                  Mrs. Ololade Omoyeni Adefulu, a retired high school
                  principal. The couple is blessed with children and lovely
                  grandchildren.
                </p>
              </>
            }
          >
            <p className="mb-3">
              Lawyer, publisher and writer on contemporary issues, Adefulu
              attended King's College Lagos and the University of Lagos,
              where he was President of the University of Lagos Students
              Union and Vice-President of the National Union of Nigerian
              Students (NUNS). A multiple winner of academic prizes, he was
              the best graduating student at the Nigerian Law School in June
              1972. He worked with the law firm of Gani Fawehinmi & Co. pre
              and post the Nigerian Law School. On 6th November 1972, he
              co-founded the corporate law firm of Odujinrin & Adefulu, a
              foremost commercial law practice in Nigeria — 50 years on, it
              is the oldest active and subsisting law partnership in
              Nigeria. Adefulu also served as Commissioner in the Ministries
              of Health & Social Welfare, Forestry & Water Resources, and
              Home Affairs in Ogun State between 1979–1983.
            </p>
            <p>
              Odujinrin & Adefulu has been most active in commercial law,
              working for major national and international companies, and
              in the implementation of major national economic policies like
              indigenization, privatization and commercialization. Adefulu
              championed the establishment of Odade Publishers, a specialist
              law publishing firm which partnered with LexisNexis to publish
              the iconic Laws of the Federation of Nigeria 2004 — to date the
              largest single publication undertaken in Africa, with a first
              print run of over 80 million pages.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/PhotoGrid_1661767509517-ptz17jo8li7khy9do5b7jbq7ygbt5iv0olza2vnu5s.png"
            name="Owonikoko Taofeek Kunle"
          >
            <p>
              Taofeek Kunle Owonikoko is a physician-scientist, Professor
              and Vice-Chair for Faculty Development in the Department of
              Hematology and Medical Oncology at the Winship Cancer
              Institute, with research focused on small cell lung cancer and
              translational oncology. Born in Nigeria, he was named a 2019
              Emory University Woodruff Leadership Academy Fellow and has
              been cited over 35,000 times for his research. In April 2021,
              he was named Chief of the Division of Hematology/Oncology at
              the UPMC Hillman Cancer Center, within the University of
              Pittsburgh's Department of Medicine.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/PhotoGrid_1661769844898-ptz2hbfbe2v7udrxefk7g9x9awq8yxkhb5lgcxsp68.png"
            name="Adetoro Abiola Oladunni"
          >
            <p>
              Abiola Adetoro is a trained English and Religious Studies
              teacher of over twenty-six years' standing. She also received
              a Diploma in Public Administration from Obafemi Awolowo
              University, Ile-Ife, in 2000. Abiola taught at various schools
              between 1996–2001 in Ijebu-Ode before resigning to venture
              into private business (merchandising and farming). Her
              interest in cancer-related issues stems from the loss of her
              father to prostate cancer in 2018 and a fundraising awareness
              campaign organized by her family as part of his burial rites,
              with donations made to an NHS hospice in London. She has had
              robust interaction with a cancer prevention advocacy group in
              London that sought her help in extending their advocacy work
              to Nigeria. She is married with children.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/PhotoGrid_1661767525496-ptz17pb9qifafm16r7qyyaazirk0fphepdw6yjfh4g.png"
            name="Dr Ipaye Babatunde"
            extra={
              <p>
                Babatunde is a Fellow of the prestigious West African College
                of Physicians (FWACP) in Community Health and holds a
                master's degree in public health from the University of
                Lagos. He is also a member of the National Postgraduate
                Medical College of Nigeria and trained at the Royal Institute
                of Public Administration, UK, in Organisational Behaviour and
                Change Management. He lectured Community Medicine and
                Primary Care at Olabisi Onabanjo University, teaching health
                management at undergraduate and postgraduate levels.
                Babatunde was employed by FHI 360 in May 2008 as Senior
                Technical Response Coordinator of the UK Department for
                International Development-funded SNR Project, coordinating
                technical support to six states. In 2009, he was hired by
                Malaria Consortium as long-term Technical Advisor to the
                National Malaria Control Program through the UK-DFID funded
                SuNMaP project, and later became a consultant Health and
                HIV/AIDS Advisor to the UK's DFID in Nigeria, supervising the
                £118 million ENR Project. In May 2011, he was engaged by WHO
                as external reviewer of the Ethiopian Malaria Programme
                Review, and has supported health missions to Kenya, Zambia,
                Rwanda, Ghana, Senegal, South Africa, and Uganda. Between
                February 2012 and October 2015, he was consultant HIV/AIDS
                Specialist and in-country lead for the $250 million World
                Bank HIV & AIDS Program Development Project, from where he
                was appointed Honourable Commissioner of Health in Ogun
                State.
              </p>
            }
          >
            <p>
              Babatunde, the immediate past Honourable Commissioner for
              Health in Ogun State, is an outstanding Public Health,
              Governance and Management Specialist with twenty-nine years'
              progressive experience in healthcare delivery at all levels,
              public and private. He helped manage several international
              donor disease-control awards including the World Bank, Global
              Fund and UK-DFID funded projects on HIV/AIDS, malaria,
              institutional development and knowledge management, and has
              provided high-level technical support to Nigerian health
              programmes as well as multi-country technical assistance on
              health policy. He graduated from Ogun State University with a
              Bachelor of Medicine and Bachelor of Surgery in 1992 as overall
              best doctor, winning 5 university prizes including the
              Chancellor's Prize, and was also best graduating doctor in
              Paediatrics and Medicine. After national service at the Delta
              State University Health Centre, Abraka, he worked as a medical
              officer at Victory Specialist Hospital, Ijebu-Igbo, before
              establishing Idunnu Hospital, Ijebu Igbo, in December 1995.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/WhatsApp-Image-2022-11-22-at-12.50.09-PM-py3rq8nczlt0o9oxxdrmotxk7njnw2e6rd0x82ht2o.jpeg"
            name="Dr Famuyiwa Felix Olusoji"
          >
            <p className="mb-3">Born 14th May, 1966.</p>
            <p className="font-display text-brand-ink text-[14px] mb-1">
              Education
            </p>
            <ul className="list-disc pl-5 mb-4">
              <li>St. Patrick's Catholic School, Yaba (1972–78)</li>
              <li>Government College, Ikorodu (1978–83)</li>
              <li>St. Gregory's College, A-Levels (1983–85)</li>
              <li>Obafemi Awolowo University, BDS (1985–92)</li>
            </ul>
            <p className="font-display text-brand-ink text-[14px] mb-1">
              Working Experience
            </p>
            <ul className="list-disc pl-5">
              <li>
                Lagos Health Service Commission — Director, LS Dental
                Services (to date)
              </li>
              <li>
                Gbagada General Hospital — Director of Clinical Services and
                Training II; HOD Dental Clinic (Feb 2020–date)
              </li>
              <li>
                General Hospital Lagos — Director of Clinical Services;
                Service Delivery Director; Quality Improvement Director
              </li>
              <li>
                General Hospital Badagry — Deputy Medical Director
                (2006–2013); HOD Dental Clinic
              </li>
              <li>
                Massey Street Children's Hospital — HOD Dental, Quality
                Improvement Officer (2002–2006)
              </li>
              <li>General Hospital Epe — HOD Dental Clinic (1996–2002)</li>
              <li>
                NYSC, Dept. of Oral & Maxillofacial Surgery, GHL (1994–95)
              </li>
              <li>Housemanship, GHL (1993–94)</li>
            </ul>
            <p className="mt-3">
              Additional training in healthcare management and quality
              improvement; basic and advanced hospital administration.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/PhotoGrid_1661767587590-ptz183eul0yl9rgpgvudhoqwfjmin61drboh5oukj4.png"
            name="Adeboyejo Fatai Adebayo"
          >
            <p className="mb-3">
              An experienced and dedicated land administrator and real
              estate professional specializing in real estate development,
              with a passion for intensive land management and housing
              development. He has been involved in large-scale programs on
              Land Title Registration, the Home-Owner's Charter Program, and
              the World Bank Property Taxation Program in Ogun State.
            </p>
            <p>
              A land administrator with the ability to grasp new concepts
              swiftly and adapt to changes in the land administration
              system, he brings confidence to roles requiring diligence,
              strong teamwork and advanced problem-solving skills, with
              dedication to quality work under stringent deadlines.
            </p>
          </TeamMemberCard>
        </ul>
      </section>

      <section className="py-[20px] md:py-[40px] px-[16px] md:px-[30px]">
        <div className="flex justify-center mb-10 md:mb-14">
          <Chip people>Management Board</Chip>
        </div>

        <ul className="flex flex-col gap-6 max-w-[900px] mx-auto">
          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/PhotoGrid_1661769844898-ptz2hbfbe2v7udrxefk7g9x9awq8yxkhb5lgcxsp68.png"
            name="Adetoro Abiola Oladunni"
            role="Executive Director"
          >
            <p>
              Abiola Adetoro is a trained English and Religious Studies
              teacher of over twenty-six years' standing. She also received
              a Diploma in Public Administration from Obafemi Awolowo
              University, Ile-Ife, in 2000. Abiola taught at various schools
              between 1996–2001 in Ijebu-Ode before resigning to venture
              into private business (merchandising and farming). Her
              interest in cancer-related issues stems from the loss of her
              father to prostate cancer in 2018 and a fundraising awareness
              campaign organized by her family as part of his burial rites,
              with donations made to an NHS hospice in London. She has had
              robust interaction with a cancer prevention advocacy group in
              London that sought her help in extending their advocacy work
              to Nigeria. She is married with children.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/PhotoGrid_1661767716988-ptz18ig9mdj6fiuv12celky9xpke2bp35e48u489rk.png"
            name="Alhaja Adenusi"
            role="Counseling"
          >
            <p>
              Adenusi Yetunde S. is a retired civil servant with the Ogun
              State Local Government Service Commission. She is a social
              worker who supports the development of women through
              workshops and seminars, works with people with special needs,
              and supports HIV/AIDS patients. She holds a Diploma in Social
              Work and a Degree in Guidance and Counseling.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/PhotoGrid_1661767625363-ptz189zpwv7lj175egorh534l8q351ri488vimktbk.png"
            name="Olutola Omiwole"
            role="Research"
          >
            <p>
              Olutola Omiwole is both a professional manager and a Medical
              Laboratory Scientist. He pioneered and headed the Medical
              Laboratory Services of Otunba Tunwase National Paediatric
              Centre, Ijebu Ode, which later became a subsidiary of the
              University of Ibadan and UCH, until 2018, when he moved on to
              start Omnistiks Diagnostic Medical Services. He believes in
              bringing corporate values to the medical space for quality
              data generation and prompt client satisfaction. Olutola holds
              Bachelor's and Master's degrees in Medical Laboratory Science
              and Chemical Pathology, and an MBA with a bias in Human
              Resource Management. He is an Associate member of the Medical
              Laboratory Science Council of Nigeria and a member of the
              Nigerian Institute of Management, with leadership, management
              and research training both at home and abroad. His goal is to
              provide strong leadership for quality-oriented diagnostics and
              medical research systems, especially in resource-limited
              settings.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-22-at-12.50.09-PM-2-300x300.jpeg"
            name="Oludare F. Adeyemi"
            role="Medical Adviser"
          >
            <p>Consultant, Clinical & Radiation Oncologist.</p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/WhatsApp-Image-2022-11-22-at-12.50.09-PM-1-py3rq6rolxqg11ro8cydjuen0vsxgo6q33py9iklf4.jpeg"
            name="Adebayo Osikomaya, Esq"
            role="Legal Adviser"
          >
            <p className="mb-3">
              An astute lawyer who has been involved in legal practice,
              banking and financial advisory for over two decades. He is
              passionate about development, welfare and improvement of
              people and society.
            </p>
            <p>
              He was a pioneer staff member of Providus Bank with
              experience across several fields of banking, and was elected
              pioneer Executive Chairman of Ijebu East Central Local Council
              Development Area, a political office he occupied between
              2016–2019. He is currently the Principal Partner in one of the
              growing law firms in Lagos, Nigeria. Hon. Osikomaya is happily
              married to Dr. Bodunrin Osikomaya, a Consultant Haematologist,
              and the marriage is blessed with children.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/2022/08/PhotoGrid_1661767686941.png"
            name="Amuludun Aishat Motunrayo"
            role="Program Officer"
          >
            <p>
              Amuludun Aishat Motunrayo is a graduate of Mass Communication
              from Tai Solarin University of Education, Ijagun, Ijebu-Ode.
              She also received a Diploma in French from L'Institut
              Universitaire Panafricaine (IUP), Bénin Republic, in 2016. Her
              interest in cancer-related issues comes from seeing how
              underrated cancer is, and how little knowledge many people
              have to live with it or care for a cancer patient.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/WhatsApp-Image-2022-11-22-at-12.51.06-PM-1-py3rq22hnrk0ezyhzsx8pdlc1yg3e6o2eggiv4rka8.jpeg"
            name="Hassan Odunuga"
            role="Site Manager"
          >
            <p>
              Alhaji Hassan Odunuga was manager/supervisor for Accumen
              Investment Ltd from 2014, before shifting his focus in 2017
              from business venture to a call to serve humanity. His
              dedication is absolute and his contribution immeasurable — he
              could be described as the engine room of the project site.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/WhatsApp-Image-2022-11-22-at-12.51.06-PM-2-py3rpz8z39g5g62lg9pczway9stzr3cve2i2favqsw.jpeg"
            name="Olamide Adefulu"
            role="Assistant Supervisor"
          >
            <p>
              Adefulu Olamide Abdulrahman is a graduate of the University of
              Lagos with a BSc in Business Administration. He is currently
              the Assistant Supervisor at the Cancer and Oncology Research
              Institute, Ososa-Ijebu.
            </p>
          </TeamMemberCard>

          <TeamMemberCard
            image="https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/WhatsApp-Image-2022-11-22-at-12.51.06-PM-py3rq3y61fml27vrotqhud498q6ttkvj2prhtoorxs.jpeg"
            name="Kodjo Adakanou"
            role="Chief Gardener"
          >
            <p>
              Adakanou Kodjo John, a professional gardener, has been with
              the foundation since 1999, first as official gardener at the
              farm in Ilefon (1999–2006), then returning at the project's
              inception in 2017 to continue as Chief Gardener. He is a
              carpenter by training, with the capacity for nearly all
              vocations.
            </p>
          </TeamMemberCard>
        </ul>
      </section>
      <Footer />
    </div>
  );
};

export default Team;
