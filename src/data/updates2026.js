// Photos and graphics added for the 2026 update. They live in
// public/images/updates-2026/ and are served from the site's base path.
const dir = `${import.meta.env.BASE_URL}images/updates-2026/`;

export const oacrcCertificate = `${dir}oacrc-2026-honourable-mention.jpg`;
export const ideasCohortPhoto = `${dir}ideas-cohort-meet.jpg`;

export const galleryPhotos = [
  { src: `${dir}gallery-1-planning-meet.jpg`, alt: 'Team ChemEca brainstorming and planning meet' },
  { src: `${dir}gallery-2-lab-setup.jpg`, alt: 'Experimental hardware and lab setup' },
  { src: `${dir}gallery-3-tech-connect.jpg`, alt: 'Team ChemEca stall at Tech Connect' },
  { src: `${dir}gallery-4-how-it-started.jpg`, alt: 'How it started and how it is going: the team in April 2024 and today', wide: true },
  { src: `${dir}gallery-5-team.jpg`, alt: 'Team ChemEca group photograph' },
];

// Where the OACRC 2026 write-up sits on the Competitions & Achievements page
export const OACRC_SECTION_ID = 'oacrc-2026';
