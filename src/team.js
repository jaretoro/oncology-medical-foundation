import React, { useEffect, useState } from "react";
import { PortableText } from "@portabletext/react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import TeamMemberCard from "./component/TeamMemberCard";
import { getTeamPage, photoUrl } from "./content";

// Team content is edited in Sanity (People + Team page). This file only
// decides how it looks. The styles below match the hand-written bios the
// page used before the content moved to Sanity.
const bioComponents = {
  block: {
    normal: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
    h4: ({ children }) => (
      <p className="font-display text-brand-ink text-[14px] mb-1">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-5 mb-4 last:mb-0">{children}</ul>
    ),
  },
};

const Bio = ({ value }) =>
  value && value.length ? <PortableText value={value} components={bioComponents} /> : null;

const CardSkeleton = () => (
  <li className="bg-white rounded-3xl ring-1 ring-black/5 overflow-hidden flex flex-col md:flex-row animate-pulse">
    <div className="w-full md:w-[36%] h-[260px] bg-brand-magenta-light" />
    <div className="w-full md:w-[64%] p-6 md:p-8 space-y-3">
      <div className="h-5 w-1/2 rounded bg-gray-200" />
      <div className="h-3 w-1/4 rounded bg-gray-200" />
      <div className="h-3 w-full rounded bg-gray-100" />
      <div className="h-3 w-5/6 rounded bg-gray-100" />
    </div>
  </li>
);

const TeamSection = ({ title, people, loading, className }) => {
  if (!loading && people.length === 0) return null;
  return (
    <section className={className}>
      <div className="flex justify-center mb-10 md:mb-14">
        <Chip people>{title}</Chip>
      </div>
      <ul className="flex flex-col gap-6 max-w-[900px] mx-auto">
        {loading
          ? [0, 1, 2].map((i) => <CardSkeleton key={i} />)
          : people.map((person) => (
              <TeamMemberCard
                key={person._id}
                image={photoUrl(person.photo)}
                name={person.name}
                role={person.role}
                extra={
                  person.moreBio && person.moreBio.length ? <Bio value={person.moreBio} /> : null
                }
              >
                <Bio value={person.bio} />
              </TeamMemberCard>
            ))}
      </ul>
    </section>
  );
};

const Team = () => {
  const [team, setTeam] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getTeamPage()
      .then(setTeam)
      .catch((err) => {
        console.error(err);
        setFailed(true);
      });
  }, []);

  const loading = !team && !failed;
  const trustees = team ? team.trustees : [];
  const management = team ? team.management : [];
  const empty = team && trustees.length === 0 && management.length === 0;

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

      {(failed || empty) && (
        <p className="text-center text-gray-600 text-[15px] py-[60px] md:py-[80px] px-[16px]">
          {failed
            ? "We couldn't load the team just now. Please refresh the page to try again."
            : "Our team page is being updated. Please check back soon."}
        </p>
      )}

      <TeamSection
        title="Board Of Trustees"
        people={trustees}
        loading={loading}
        className="py-[60px] md:py-[80px] px-[16px] md:px-[30px]"
      />
      <TeamSection
        title="Management Board"
        people={management}
        loading={loading}
        className="py-[20px] md:py-[40px] px-[16px] md:px-[30px]"
      />
      <Footer />
    </div>
  );
};

export default Team;
