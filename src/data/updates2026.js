// Photos and graphics added for the 2026 update. They live in
// public/images/updates-2026/ and are served from the site's base path.
const dir = `${import.meta.env.BASE_URL}images/updates-2026/`;

export const oacrcCertificate = `${dir}oacrc-2026-honourable-mention.jpg`;
export const ideasCohortPhoto = `${dir}ideas-cohort-meet.jpg`;

// "Life at ChemEca": the two carousel rows use different photos
export const galleryTop = [
  { src: `${dir}gallery-1-planning-meet.jpg`, alt: 'Team ChemEca brainstorming and planning meet' },
  { src: `${dir}gallery-2-lab-setup.jpg`, alt: 'Experimental hardware and lab setup' },
  { src: `${dir}gallery-3-tech-connect.jpg`, alt: 'Team ChemEca stall at Tech Connect' },
  { src: `${dir}gallery-4-how-it-started.jpg`, alt: 'How it started: the team in April 2024' },
  { src: `${dir}gallery-4b-how-its-going.jpg`, alt: 'How it is going: the team today' },
  { src: `${dir}gallery-5-team.jpg`, alt: 'Team ChemEca group photograph' },
];

export const galleryBottom = [
  { src: `${dir}gallery-6-showcase-booth.jpg`, alt: 'Team ChemEca members at a showcase booth' },
  { src: `${dir}gallery-7-gsc-demo.jpg`, alt: 'Team members with the capture setup at GSC phase 2' },
  { src: `${dir}gallery-8-gsc-visitors.jpg`, alt: 'Visitors gathered around the team at GSC phase 2' },
  { src: `${dir}gallery-9-team-session.jpg`, alt: 'Team ChemEca session in a classroom' },
  { src: `${dir}gallery-10-team-tee.jpg`, alt: 'Team ChemEca T-shirt: Catalysing Reactions into Reality' },
  { src: `${dir}gallery-11-team-2026.jpg`, alt: 'Team ChemEca members, 2026' },
];

// Where the OACRC 2026 write-up sits on the Competitions & Achievements page
export const OACRC_SECTION_ID = 'oacrc-2026';
