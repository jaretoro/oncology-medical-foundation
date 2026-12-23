// Every query for editable website content lives here, so pages never talk
// to Sanity directly. Moving to another content system later should mean
// rewriting this file, not every page.
import sanityClient from "./sanity";
import imageUrlFor from "./component/imageUrlFor";

const personFields = `_id, name, role, photo, bio, moreBio`;

// The Team page: the people in each section, in the order editors set.
// People referenced but not yet published are dropped rather than shown
// as empty cards.
export const getTeamPage = async () => {
  const page = await sanityClient.fetch(
    `*[_id == "teamPage"][0]{
      "trustees": trustees[]->{${personFields}},
      "management": management[]->{${personFields}}
    }`
  );
  const clean = (people) => (people || []).filter(Boolean);
  return {
    trustees: clean(page && page.trustees),
    management: clean(page && page.management),
  };
};

// Square crop that respects the editor's chosen focus point (hotspot).
export const photoUrl = (photo, size = 720) =>
  photo && photo.asset
    ? imageUrlFor(photo).width(size).height(size).fit("crop").auto("format").url()
    : undefined;
