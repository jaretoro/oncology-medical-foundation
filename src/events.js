import React from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import EventCard from "./component/EventCard";

const Events = () => {
  return (
    <div>
      <Navbar />
      <section className="relative min-h-[38vh] md:min-h-[46vh] mx-[16px] md:mx-[30px] mt-[16px] rounded-3xl overflow-hidden bg-gradient-to-br from-brand-magenta-deep via-brand-magenta-deep to-brand-blue-deep flex flex-col justify-center px-[24px] md:px-[60px] py-[40px]">
        <div className="mb-5">
          <Chip people>On The Ground</Chip>
        </div>
        <h1 className="font-display text-white text-[32px] md:text-[48px] leading-[1.1] mb-4 max-w-[18ch]">
          Our Awareness Programmes
        </h1>
        <p className="text-gray-300 text-[15px] md:text-[17px] max-w-[60ch]">
          A running log of the schools and communities we've visited to
          teach cancer prevention, detection, and treatment — most recent
          first.
        </p>
      </section>

      <section className="py-[60px] md:py-[80px] px-[16px] md:px-[30px]">
        <div className="flex flex-col gap-6 max-w-[820px] mx-auto">
          <EventCard
            title="Isonyin Grammar School"
            meta={["12 October 2023", "45 Teachers", "Bone Tumor"]}
            images={[
              "./asset/imgae1.jpg",
              "./asset/imgae2.jpg",
              "./asset/imgae3.jpg",
              "./asset/imgae4.jpg",
              "./asset/imgae5.jpg",
            ]}
          >
            The foundation was at Isonyin Grammar School, Isonyin via Ijebu
            Ode, for a cancer awareness programme. Our resource person was
            Dr Adekunle Adebanjo of Ola Olu Specialist Hospital.
          </EventCard>

          <EventCard
            title="Tai Solarin University of Education Secondary School"
            meta={["20 October 2022", "715 Students · 16 Teachers", "Breast Cancer"]}
            images={[
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0003-pyal0pfp6yx5u4zr7wasne2t5zcqb3twhwownom4dc.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0006-pyal0t71yb2b4kualxxaxd4njiu75w8tufauksgjog.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0007-pyal0u4w553lg6sxggbxhuw44wpkdlck6jyc22f5i8.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0009-pyal0xw8wh8qqmnguhyfrtxyig718drhj2k9z69ktc.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0011-pyal11nlntdw12i08jky1szsvzoi366evl67wa404g.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0012-pyal12lfunf6cogn31zkmar9hdjvava57ptpdk2ly8.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0008-pyal0w0kit663eq75h56muf1bogaszk0ut9b0mcd5s.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0004-pyal0rbdkmzqhcx0wx41sdlqcr3gqi1d65zvm8jc0w.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0005-pyal0s97rh10syvnrfiocvd6y4yty753iand3ihxuo.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0013-pyal14h48bhqzwdws2straa6o5alq9hlvz4oc3ztls.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG-20221020-WA0010-pyal0zrxa5bbdukqjirowtgvp7xrnryy7bv8xq6sgw.jpg",
            ]}
          >
            We spoke with both teachers and students on the types, causes,
            prevention and treatment of cancer — breast cancer was the main
            topic, and students were taught self breast examination.
          </EventCard>

          <EventCard
            title="Ogbogbo Baptist Grammar School"
            meta={["13 October 2022", "71 Students · 2 Teachers", "Cancer Awareness"]}
            images={[
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_131043-pyaks9ttvhdjo38rgr2as0oxaix68vclo5z2nb4a74.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_131113-scaled-pyakup8tj2p7ntpsaaulpwmsjcyb4pzn06n8a1io4g.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_131118-scaled-pyakvn30d3zj9scmsph67o3dx8bittpz4u4pk04hwg.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_133426-pyal0nk0taul6x2hivhjiejvz7lzvpmftndxp4owps.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_131107-scaled-pyakspt33nzf5gljvfyygenre2qevq41ed2bt0gl9c.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_131123-scaled-pyakxlkwloo1gji8d1y6woayh4o1v4huej24jr7yxs.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_130927-scaled-pyakp43cwj1un9tywvwfwbe5ewhrdht2wj1bktsx40.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_132346-scaled-pyakyxioa8hnwnkll4o5xu7grs3rros5l4bw0v8w4g.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20221013_133422-pyal0kqi8sqq836kzc9nsx9i71zw8mb8t9fh9at38g.jpg",
            ]}
          >
            The topic of the seminar was "Cancer: A Knock From The Innermost
            Room." Our resource person was Mr Olutola Omiwole, from the
            foundation, with Mrs Abiola Adetoro, Ms Aisha Amuludun, Mr
            Akinloye and Mrs Yetunde Adenusi also present. The seminar ran
            from 12:40pm to 2pm, with plenty of questions answered along the
            way.
          </EventCard>

          <EventCard
            title="Academic Staff Union of Secondary School Teachers"
            meta={["23 February 2021", "87 Teachers", "The Woman, The Cancer And The Cost"]}
            images={[
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_113953_resized_20220721_023619088-scaled-pyalzka8msmydkd0ogpqm3f67djqr17kafm4c2xjmo.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_113949_resized_20220721_023619733-scaled-pyalz1hgu3x7xd4bq8l7885ybo4eh34xjukeqjpf34.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_113937_resized_20220721_023620395-scaled-pyalyiop1f7hh5vms0gnucwqfyp2752at9ip50hajk.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_115548_resized_20220721_023616993-scaled-pyam4ivkpbffnh5lplwurucr2l3hdiwkazkdinkqsg.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_115534_resized_20220721_023616287-scaled-pyam3fecq9xe3uqy44uiv4be4ei2e8ju5k5zd17a1s.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_114003_resized_20220721_023615525-scaled-pyam0sgnk0bfj8kuiht7da9u4hhzst2y4i9xw341i8.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_113958_resized_20220721_023618431-scaled-pyam040umbdz5dkch78wkgfuogug8odxd5bbew4a00.jpg",
              "https://oncomhfoundation.org/wp-content/uploads/elementor/thumbs/IMG_20210223_104036-scaled-pyalt9r4vq0unji2f8snf6l31ika7z893ae3oe9fa8.jpg",
            ]}
          >
            The Oncology Medical Facilities and Health Foundation, Ososa,
            held a seminar with the Academic Staff Union of Secondary
            School Teachers (Ijebu-Ode chapter) at Adeola Odutola College,
            Ijebu-Ode — delivered by Mr Tola Omiwole. Mrs Abiola Adetoro and
            Mrs Adenusi attended for the foundation, alongside cancer
            survivor Mrs Jumoke Oyegbola, who shared her experience with
            breast cancer and how she's coping with it as a victor, not a
            victim. The seminar ran from 11am to 3:30pm.
          </EventCard>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Events;
