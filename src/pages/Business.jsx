import React from 'react';
import SubsystemPage from '../components/SubsystemPage';
import hero from '../assets/business.jpeg';
import ttb from '../assets/Havc.webp';
import colab from '../assets/group_photo.jpg';
import { ideasCohortPhoto } from '../data/updates2026';

const sections = [
  {
    title: 'Tech to Business',
    image: ttb,
    alt: 'HVAC and ChemEca technology diagram',
    text: 'This involves translating technological innovations into viable business solutions. The subsystem identifies potential market opportunities for the developed technology and formulates strategies to commercialize it. Key activities include defining the value proposition, identifying target customers, and creating business models that align with industry needs.',
  },
  {
    title: 'Ideas Cohort',
    image: ideasCohortPhoto,
    photo: true,
    alt: 'Team ChemEca members at an Ideas Cohort meet',
    text: 'A comprehensive analysis is conducted to assess the economic and technical feasibility of the project. This includes evaluating production costs, scalability, market demand, and the return on investment (ROI). Technical performance data is combined with financial metrics to create a balanced view of the technology’s commercial prospects.',
  },
  {
    title: 'Professor and Industry Mentorship',
    image: colab,
    photo: true,
    alt: 'Team ChemEca with mentors',
    text: 'This aspect emphasizes establishing partnerships with industrial stakeholders to secure funding and gain mentorship for the project. Collaborations with companies, venture capitalists, and government agencies provide financial support for scaling up prototypes and pilot studies. Mentorship helps refine the technology, align with standards, and co-develop innovations.',
  },
];

const Business = () => (
  <SubsystemPage heroImage={hero} title='Business & Media' sections={sections} />
);

export default Business;
