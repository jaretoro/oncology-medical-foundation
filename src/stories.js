import React from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import StoryCard from "./component/StoryCard";

const Stories = () => {
  return (
    <div>
      <Navbar />
      <section className="relative min-h-[42vh] md:min-h-[52vh] mx-[16px] md:mx-[30px] mt-[16px] rounded-3xl overflow-hidden flex flex-col justify-center">
        <img
          src="./asset/bloodbag.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-magenta-deep/90" />
        <div className="relative px-[24px] md:px-[60px] py-[32px]">
          <div className="mb-5">
            <Chip people>Real Families, Real Outcomes</Chip>
          </div>
          <h1 className="font-display text-white text-[32px] md:text-[48px] leading-[1.1] mb-4 max-w-[16ch]">
            Our Cancer Stories
          </h1>
          <p className="text-gray-200 text-[15px] md:text-[17px] max-w-[60ch]">
            Ten accounts from the families we've walked alongside — told
            honestly, including the outcomes we wish had been different.
          </p>
        </div>
      </section>

      <section className="py-[60px] md:py-[80px] px-[16px] md:px-[30px]">
        <div className="flex justify-center mb-4">
          <Chip people>The Accounts</Chip>
        </div>
        <p className="text-gray-500 text-[14.5px] text-center max-w-[60ch] mx-auto mb-12 md:mb-16">
          Each case below is a real family we've supported. Tap "Continue
          reading" for the full account.
        </p>

        <div className="flex flex-col gap-6 max-w-[720px] mx-auto">
          <StoryCard
            caseNumber={1}
            tag="Breast Cancer"
            summary="A 48-year-old widow with children still young and schooling. Breast Cancer, Stage III — reported when she contacted the foundation on November 3, 2020."
            name="Mrs Docas Okeowo"
            location="Ikorodu"
          >
            <p className="mb-3">Date she detected: March 2020</p>
            <p className="mb-3">Reasons she contacted the foundation: money</p>
            <p className="mb-3">
              What she had done earlier: visited a facility where they placed
              her on wrong drugs and false hope.
            </p>
            <p className="mb-3">
              The role the foundation played: the foundation attempted to
              advise her to use a suitable oncology facility, but the patient
              was referred to a private center due to delay and
              inaccessibility of the public facility they visited. The
              foundation then had to just support with funds, monitoring,
              professional networking and advise.
            </p>
            <p className="mb-3">
              Reports: The patient was billed for biopsy sampling, but the
              doctors realized that the case was an emergency, and then
              advised them for prompt mastectomy procedure. Mastectomy was
              done and the patient started the prescribed courses of
              chemotherapy.
            </p>
            <p className="mb-3">
              Outcome: The patient took the first chemotherapy, and on the
              2nd chemotherapy visit, metastasis to the lung was confirmed by
              an X-ray, and the patient couldn't make it. She died.
            </p>
            <p className="mb-2">
              Our Observations: The patient's outcome was constrained by
            </p>
            <ul className="mb-3 list-disc pl-5">
              <li>Poverty</li>
              <li>Late presentation or detection</li>
              <li>Inappropriate helps</li>
              <li>Inaccessible oncology</li>
              <li>Ignorance</li>
              <li>
                Oncologist: Inappropriately trained oncology professionals,
                especially for chemo administration.
              </li>
            </ul>
            <p className="mb-2">
              Our further observation in relation to her medical handling are
              highlighted below:
            </p>
            <ol className="list-decimal pl-5 flex flex-col gap-1">
              <li>The chemotherapy drugs administered got her hands burnt.</li>
              <li>
                The quality of the chemotherapy drug could not be ascertained
                because it was bought in the open market.
              </li>
              <li>
                Her blood results and therapeutic drug monitoring could not be
                ascertained before the next course of chemo administration.
              </li>
            </ol>
          </StoryCard>

          <StoryCard
            caseNumber={2}
            tag="Eye Cancer"
            summary="A civil servant who first noticed her eyes itching. Advised to have surgery to excise the eye, but was too anxious to go ahead at first."
            name="Mrs Mubo Adegabi"
            location="Lagos State"
          >
            <p className="mb-3">
              History: She first noticed that her eyes were itching, then she
              visited a hospital where they first told her she had a sort of
              eye cancer. She was advised to agree to surgical treatment
              which would involve excising the eye but she was very anxious
              and didn't want to go ahead.
            </p>
            <p className="mb-3">
              She later was advised to seek a second opinion with our
              foundation, which she did. We enlightened her and encouraged
              her to think more of saving her life than her eyes, and she
              reconsidered her decision. She was scheduled for pre-surgery
              treatments to include rounds of chemotherapy, and taken through
              a series of tests including brain and neck CT scan and other
              requisite tests. She was later admitted for surgery. The
              surgery was done and the blood result revealed anemia. She was
              transfused, but she died before she was discharged.
            </p>
            <p className="mb-3">
              Our Inference: Health financing is a major factor mitigating
              effective cancer treatment. Too much time was taken while the
              patient was looking for money to run the tests and procedures.
              The condition kept getting irredeemable, taking advantage of
              the delays.
            </p>
            <p className="mb-3">
              The foundation sponsored most of the treatment from surgery to
              chemotherapy. She passed away on the second application of
              chemotherapy.
            </p>
            <p>All treatment was done at LASUTH.</p>
          </StoryCard>

          <StoryCard
            caseNumber={3}
            tag="Breast Cancer"
            summary="A 47-year-old divorcee with children, a high school teacher, who resorted to herbs and nature before contacting the foundation."
            name="Mrs Docas Okeowo"
            location="Ijebu Ode"
          >
            <p className="mb-3">Occupation: Secondary school teacher</p>
            <p className="mb-3">
              Date she detected: not certain, but seemed early
            </p>
            <p className="mb-3">
              Date she contacted the foundation: November 2020
            </p>
            <p className="mb-3">Reasons she contacted: money</p>
            <p className="mb-3">
              What she had done earlier: resorted to herbs and nature. She
              had been anxious of chemotherapy and defied the advice for
              orthodox procedures.
            </p>
            <p className="mb-3">
              The role the foundation played: we arranged counselling
              sessions, sponsored and financed more tests.
            </p>
            <p className="mb-3">
              Report: She absconded and refused every piece of advice for
              orthodox procedures. She expressed her blunt reservations for
              chemotherapy because of its cytotoxic effect.
            </p>
            <p className="mb-3">
              Outcome: We got the report of her death after about 2 years
              since she absconded.
            </p>
            <p className="mb-2">
              Our Observations: the patient's outcome was constrained by
            </p>
            <ul className="list-disc pl-5">
              <li>Depression</li>
              <li>Delusion</li>
              <li>Poverty</li>
              <li>Mental stress</li>
              <li>Inability to submit to superior idea</li>
            </ul>
          </StoryCard>

          <StoryCard
            caseNumber={4}
            tag="Gastric Cancer"
            summary="A 49-year-old female with advanced gastric cancer — the multispecialty management plan her case needed was unaffordable to both patient and foundation."
          >
            <p className="mb-3">Date she detected: not certain</p>
            <p className="mb-3">
              What she had done earlier: she was in a standard hospital for
              investigations. The role the foundation played: sought the
              best oncology facility and professional for her to consider.
            </p>
            <p className="mb-3">
              Report: We got one of our oncologists who designed a suitable
              management guideline for her. She was to be handled by a
              multispecialty schedule with top-of-the-range cancer drugs, but
              the cost was very huge and seemed unaffordable to the patient,
              as well as the foundation.
            </p>
            <p className="mb-3">Outcome: She is still on management.</p>
            <p>
              Our observation: it is a huge cost to give quality management
              to combat cancer, and it seems a great task for just an
              individual to bear. African communities need a lot of
              intervention, as well as training, in order to be equal to the
              task of fighting cancer.
            </p>
          </StoryCard>

          <StoryCard
            caseNumber={5}
            tag="Breast Cancer"
            summary="A 42-year-old female diagnosed with invasive ductal carcinoma who absconded to alternative care out of anxiety about mastectomy, until it grew worse."
            name="Mrs Docas Okeowo"
            location="Ijebu Ode"
          >
            <p className="mb-3">
              Nature: initially diagnosed with invasive ductal carcinoma,
              advised to go for mastectomy, but absconded due to anxiety.
              Resorted to alternative care until it grew worse.
            </p>
            <p className="mb-3">
              Date she contacted the foundation: 10th August, 2021
            </p>
            <p className="mb-3">
              Reason she contacted the foundation: for financial support
            </p>
            <p className="mb-3">
              The role the foundation played: discussed her case with
              oncologists in our network, who drew up a management plan for
              her and offered to help with subsidized cost. She was advised
              to do some rounds of chemotherapy before surgery, then further
              chemo.
            </p>
            <p className="mb-3">
              Report: the patient could not raise enough money to complement
              the support the foundation could afford to give, then she
              sourced a doctor who would just do the surgery right away. The
              foundation couldn't put up with such a dangerous management
              approach, and the patient absconded to self help.
            </p>
            <p className="mb-3">Outcome: we couldn't follow up.</p>
            <p className="mb-2">Our observation:</p>
            <ul className="list-disc pl-5">
              <li>Fear of medical invasive procedure, especially mastectomy</li>
              <li>Lack of fund for appropriate management or treatment plan</li>
              <li>Poverty</li>
            </ul>
          </StoryCard>

          <StoryCard
            caseNumber={6}
            tag="Cervical Cancer"
            summary="A trader diagnosed with cervical cancer who had the money to treat herself, but wasn't handled by a professional oncologist and relapsed."
            name="Mrs Osho"
          >
            <p className="mb-3">
              Profession: a trader. Diagnosis: cancer of the cervix.
            </p>
            <p className="mb-3">
              Her case profiling: allegedly, she was diagnosed by a
              gynecologist at a private hospital. Surgery was performed,
              biopsy taken and analysed. Her histology reportedly revealed a
              first stage ovarian cancer. She reportedly underwent 2 rounds
              of chemotherapy in the same hospital, but absconded due to her
              fear of complications from the chemo.
            </p>
            <p className="mb-3">
              She was said to have experienced a relapse a few months after,
              and went for a second consultation, after which she was
              referred to the University College Hospital, Nigeria. She was
              scheduled for 6 courses of chemotherapy, and unfortunately died
              a few hours after the 6th course, reportedly due to anemia.
            </p>
            <p className="mb-2">Our inference:</p>
            <ul className="list-disc pl-5">
              <li>This patient had money to treat herself</li>
              <li>
                She was not handled by a professional oncologist — adequate
                and proper referral wasn't done
              </li>
              <li>Patient counselling and follow up was not adequate</li>
              <li>
                Proper therapeutic drug monitoring could have been done to
                avert anemia
              </li>
              <li>
                Largely, there is a paucity of adequate oncology facilities,
                professionals, and training in Nigeria
              </li>
            </ul>
          </StoryCard>

          <StoryCard
            caseNumber={7}
            tag="Brain Tumor"
            summary="Age 10 — diagnosed with a brain tumor in June 2021. Two surgeries and radiation/chemotherapy so far, raised through family, friends, loans, and foundation support."
            name="Hassan Oluwamayowa"
            location="Isonyin, Ijebu"
          >
            <p className="mb-3">
              Diagnosis: brain tumor on June 17, 2021 at Babcock University
              Teaching Hospital, Ilishan, Ogun State.
            </p>
            <p className="mb-3">
              Preliminary surgery was carried out on June 21, 2021. The first
              surgery cost ₦2.4 million, raised from family, friends and
              loans. He had his major surgery in September 2021, which also
              cost a sum of ₦3 million.
            </p>
            <p className="mb-3">
              Thereafter, he was referred to LUTH for radiation, and
              chemotherapy was concluded in December 2021 at a sum of about
              ₦2.5 million. The first stage was carried out on Wednesday,
              January 26, 2022, while the second stage was to be carried out
              on March 28, 2022.
            </p>
            <p>
              Our foundation helped raise money for two sections of the
              chemotherapy, and rendered counseling and other support.
            </p>
          </StoryCard>

          <StoryCard
            caseNumber={8}
            tag="Breast Cancer"
            summary="A married trader from Abeokuta South whose cancer was already stage 4 by the time it was detected — no surgery has been carried out beyond removing the lump."
            name="Mrs Temitope Latifat"
            location="Ota, Ogun State"
          >
            <p className="mb-3">
              Local government: Abeokuta South. Status: married. Occupation:
              trader.
            </p>
            <p className="mb-3">
              The cancer was detected June 2021 and was already stage 4 then,
              with no underlying ailment prior to that time.
            </p>
            <p className="mb-3">
              She has been given water, blood and Augmentin so far across all
              hospitals visited. No surgery has been carried out except
              removal of the lump discovered in her breast in June, which
              testing revealed to be stage 4.
            </p>
            <p className="mb-3">
              Her present health condition is poor — her right breast has
              swollen up and heavy while the left breast maintains the
              normal shape. The hospital where the lump was discovered and
              removed is First Contact Hospital, Kuto, Abeokuta, Ogun State.
            </p>
            <p className="mb-3">
              She was said to have experienced a relapse a few months after,
              and went for a second consultation, after which she was
              referred to University College Hospital, Nigeria. She was
              scheduled for 6 courses of chemotherapy, and unfortunately died
              a few hours after the 6th course, reportedly due to anemia.
            </p>
            <p className="mb-2">Our inference:</p>
            <ul className="list-disc pl-5">
              <li>This patient had money to treat herself</li>
              <li>
                She was not handled by a professional oncologist — adequate
                and proper referral wasn't done
              </li>
              <li>Patient counselling and follow up was not adequate</li>
              <li>
                Proper therapeutic drug monitoring could have been done to
                avert anemia
              </li>
              <li>
                Largely, there is a paucity of adequate oncology facilities,
                professionals, and training in Nigeria
              </li>
            </ul>
          </StoryCard>

          <StoryCard
            caseNumber={9}
            tag="Anorectal Adenocarcinoma"
            summary="A 16-year-old in SS3, raised by a low-income father and aged grandparents, misdiagnosed twice before an accurate diagnosis and a chemotherapy plan the family can't fully afford."
            name="Oresotu Oluwapelumi"
            location="Ijebu Ode"
          >
            <p className="mb-3">Date: Monday, 7th March, 2023</p>
            <p className="mb-3">
              Biodata and family history: a 16-year-old female, currently in
              SS3 at OLAS Secondary School, Ijebu Ode. She is being raised by
              her father, a PTA teacher with a very low income, and her aged
              maternal grandparents whom she currently lives with. Her mother
              died when she was 10 years old, leaving her and her only
              brother. Her father remarried recently, the major reason they
              opted to live away from home, with the grandparents.
            </p>
            <p className="mb-3">
              Case history: she reportedly started having lower abdominal
              pain in early July 2022, and the guidance promptly attempted to
              treat her with herb preparations whose names and compositions
              couldn't be ascertained. This did not resolve the problem, and
              towards the end of July, they took her to Elshaddai Hospital in
              Ijebu Ode, where she was diagnosed with an infection, admitted,
              and placed on treatment regimens. Her symptoms subsided
              briefly, then resurged.
            </p>
            <p className="mb-3">
              She was taken to Lagos by an aunt, where a hospital (name
              unascertained) concluded she was having pelvic inflammatory
              disease (PID) and piles. She was treated again with no
              significant improvement. Back in Ijebu Ode, she noticed her
              menstruation had stopped. At Elshaddai again, they hurriedly
              assumed pregnancy until tests proved otherwise.
            </p>
            <p className="mb-3">
              She was then taken to Detomi Hospital in Ijebu Ode. The
              clinician there discovered she could be having a tumor and
              referred her to Ogun State University Teaching Hospital
              (OSUTH), where a series of tests — abdomino-pelvic scan,
              abdominal CT, MRI, and biopsy histology — pointed to "anorectal
              adenocarcinoma" with possible invasion to peripheral tissues.
              She was placed on a regimen of 6 rounds of chemotherapy and has
              taken the first round, at an estimated cost of ₦76,000; the
              second round was expected to cost somewhat less. The family
              currently has a financial incapability, which is the major
              reason for consulting the foundation for financial support.
            </p>
            <p className="mb-3">
              Foundation representatives met with the family on 7th March,
              2023, and took her history as above. We provided detailed
              counseling and observed that she would do well if her
              psychosocial wellbeing — largely affected by unfavourable
              family factors — could be attended to, especially by her
              father. We counseled the father, who promised to adjust
              favorably.
            </p>
            <p className="mb-3">
              We also arranged to check her blood level (PCV) ahead of
              another round of chemotherapy: she was reportedly anemic and
              took 3 pints of blood prior to the first chemotherapy. Her
              post-transfusion PCV was reportedly 33%, and 31% at our own
              check — considered fair for 2 weeks after transfusion.
            </p>
            <p className="mb-3">
              Though time is very short to commit to raising funds for her,
              we remain hopeful to be able to support.
            </p>
            <p>
              Conclusion: we recommend her for support from all quarters —
              not only for this round of chemotherapy, but for the other
              rounds until she completes her doses. We also hope to follow
              up on how well she is adjusting to better psychosocial needs.
            </p>
          </StoryCard>

          <StoryCard
            caseNumber={10}
            tag="Blood Cancer"
            summary="A 14-year-old girl diagnosed with cancer of the blood, still undergoing treatment at LASUTH after presenting with abdominal pain."
          >
            <p>
              It started with an abdominal pain, and on getting to a general
              hospital, tests were carried out and the sickness was
              discovered. She's still undergoing treatment.
            </p>
          </StoryCard>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Stories;
