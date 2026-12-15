import React from 'react';
import Card from '../components/Card';
import { Reveal, RevealGroup, RevealItem } from '../components/motion';

// Faculty Advisors
import sudarshanVijay from '../assets/profiles/img1.jpg';
import sandipRoy from '../assets/profiles/img2.jpg';

// Team 2026–27
import omAnghan from '../assets/team-2026/om-anghan.jpg';
import jayantDeshmukh from '../assets/team-2026/jayant-deshmukh.jpg';
import pranjalUniyal from '../assets/team-2026/pranjal-uniyal.jpg';
import amanDisa from '../assets/team-2026/aman-disa.jpg';
import mananAgrawal from '../assets/team-2026/manan-agrawal.jpg';
import manoharKadiyam from '../assets/team-2026/manohar-kadiyam.jpg';
import omGaur from '../assets/team-2026/om-gaur.jpg';
import dharshanaD from '../assets/team-2026/dharshana-d.jpg';
import gopalaZanwar from '../assets/team-2026/gopala-zanwar.jpg';
import tanushGoyal from '../assets/team-2026/tanush-goyal.jpg';
import rudranshGolhani from '../assets/team-2026/rudransh-golhani.jpg';
import ishaanGanesh from '../assets/team-2026/ishaan-ganesh.jpg';
import tanviSarode from '../assets/team-2026/tanvi-sarode.jpg';
import eshanBansal from '../assets/team-2026/eshan-bansal.jpg';
import aishwaryaBobade from '../assets/team-2026/aishwarya-bobade.jpg';
import navneetKumar from '../assets/team-2026/navneet-kumar.jpg';
import davidBanjare from '../assets/team-2026/david-banjare.jpg';
import anubhavDas from '../assets/team-2026/anubhav-das.jpg';
import paritoshTupkary from '../assets/team-2026/paritosh-tupkary.jpg';
import aaravKapadia from '../assets/team-2026/aarav-kapadia.jpg';
import arnavSingh from '../assets/team-2026/arnav-singh.jpg';
import priyamMehta from '../assets/team-2026/priyam-mehta.jpg';
import shlokPatel from '../assets/team-2026/shlok-patel.jpg';
import arnavGanguly from '../assets/team-2026/arnav-ganguly.jpg';
import adityaSingla from '../assets/team-2026/aditya-singla.jpg';
import samidhaLandge from '../assets/team-2026/samidha-landge.jpg';
import sanjanaPS from '../assets/team-2026/sanjana-ps.jpg';
import mmNiranjan from '../assets/team-2026/m-m-niranjan.jpg';
import harshitGoplani from '../assets/team-2026/harshit-goplani.jpg';

// Sections render in this order.
const teamSections = [
  {
    title: 'Faculty Advisor',
    members: [
      { name: 'Sudarshan Vijay', email: 'sudarshan.vijay@iitb.ac.in', position: 'Faculty Advisor', image: sudarshanVijay },
      { name: 'Sandip Roy', email: 'sr@iitb.ac.in', position: 'Faculty Advisor', image: sandipRoy },
    ],
  },
  {
    title: 'Team Leads',
    members: [
      { name: 'Om Anghan', position: 'Team Lead', image: omAnghan },
      { name: 'Jayant Deshmukh', position: 'Team Lead', image: jayantDeshmukh },
    ],
  },
  {
    title: 'Subsystem Leads',
    members: [
      { name: 'Pranjal Uniyal', position: 'Subsystem Lead, R&D', image: pranjalUniyal },
      { name: 'Aman Disa', position: 'Subsystem Lead, Process Simulation', image: amanDisa },
      { name: 'Manan Agrawal', position: 'Subsystem Lead, Design & Control', image: mananAgrawal },
      { name: 'Manohar Kadiyam', position: 'Subsystem Lead, Business & Media', image: manoharKadiyam },
    ],
  },
  {
    title: 'Research & Development',
    members: [
      { name: 'Om Gaur', position: 'Member', image: omGaur },
      { name: 'Dharshana D', position: 'Member', image: dharshanaD },
      { name: 'Gopala Zanwar', position: 'Member', image: gopalaZanwar },
      { name: 'Tanush Goyal', position: 'Member', image: tanushGoyal },
      { name: 'Rudransh Golhani', position: 'Member', image: rudranshGolhani },
    ],
  },
  {
    title: 'Process Simulation',
    members: [
      { name: 'Ishaan Ganesh', position: 'Member', image: ishaanGanesh },
      { name: 'Tanvi Sarode', position: 'Member', image: tanviSarode },
      { name: 'Eshan Bansal', position: 'Member', image: eshanBansal },
      { name: 'Aishwarya Bobade', position: 'Member', image: aishwaryaBobade },
      { name: 'Navneet Kumar', position: 'Member', image: navneetKumar },
    ],
  },
  {
    title: 'Design & Control',
    members: [
      { name: 'David Banjare', position: 'Member', image: davidBanjare },
      { name: 'Anubhav Das', position: 'Member', image: anubhavDas },
      { name: 'Paritosh Tupkary', position: 'Member', image: paritoshTupkary },
      { name: 'Aarav Kapadia', position: 'Member', image: aaravKapadia },
      { name: 'Arnav Singh', position: 'Member', image: arnavSingh },
      { name: 'Priyam Mehta', position: 'Member', image: priyamMehta },
      { name: 'Shlok Bharatkumar Patel', position: 'Member', image: shlokPatel },
    ],
  },
  {
    title: 'Business & Media',
    members: [
      { name: 'Arnav Ganguly', position: 'Member', image: arnavGanguly },
      { name: 'Aditya Singla', position: 'Member', image: adityaSingla },
      { name: 'Samidha Landge', position: 'Member', image: samidhaLandge },
      { name: 'Sanjana P S', position: 'Member', image: sanjanaPS },
      { name: 'M M Niranjan', position: 'Member', image: mmNiranjan },
      { name: 'Harshit Goplani', position: 'Member', image: harshitGoplani },
    ],
  },
];

const Team = () => (
  <div className='page-container pb-16 pt-32 md:pt-40'>
    <Reveal className='mx-auto max-w-2xl text-center'>
      <p className='eyebrow mb-4'>2026–27</p>
      <h1 className='heading-lg'>Our Team</h1>
      <p className='body-text mt-6'>The people behind Team ChemEca, from faculty advisors to every subsystem.</p>
    </Reveal>

    {teamSections.map((section, i) => (
      <section key={section.title} className='mt-16 md:mt-24' aria-labelledby={`team-section-${i}`}>
        <Reveal>
          <h2 id={`team-section-${i}`} className='heading-md text-center'>
            {section.title}
          </h2>
          <div className='mx-auto mt-4 h-px w-16 bg-accent/60' aria-hidden='true' />
        </Reveal>
        <RevealGroup className='mt-8 flex flex-wrap justify-center gap-3 sm:gap-5' stagger={0.06} amount={0.05}>
          {section.members.map((member) => (
            <RevealItem key={member.name} className='w-[calc(50%-0.375rem)] sm:w-52 lg:w-56'>
              <Card name={member.name} image={member.image} position={member.position} email={member.email} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    ))}
  </div>
);

export default Team;
