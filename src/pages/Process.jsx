import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import SubsystemPage from '../components/SubsystemPage';
import hero from '../assets/Proc.jpg';
import models from '../assets/process_flow_sheet.webp';
import fab from '../assets/Q_plot.webp';
import safety from '../assets/PandID.webp';

const sections = [
  {
    title: 'Modeling',
    image: models,
    alt: 'Process flow sheet',
    text: 'The modeling phase uses advanced simulation tools such as DWSim and Aspen Plus to design and optimize chemical processes. This includes developing accurate process flow diagrams (PFDs), performing material and energy balances, and simulating operational conditions to assess performance. These simulations provide insights into system efficiency, identify bottlenecks, and guide decisions for improving energy use, material flow, and overall process feasibility.',
  },
  {
    title: 'Results & Sensitivity Analysis',
    image: fab,
    alt: 'Sensitivity analysis plot',
    text: 'Fabrication transforms process designs into functional prototypes. Using AutoCAD, detailed engineering drawings of equipment and system layouts are prepared, ensuring precision and feasibility. These drawings serve as blueprints for constructing essential components such as reactors, pipelines, and adsorbent beds. The fabrication phase emphasizes creating scalable and robust systems that bridge theoretical concepts with practical implementation.',
  },
  {
    title: 'Piping and Instrumentation',
    image: safety,
    alt: 'Piping and instrumentation diagram',
    text: 'Safety is integral to every stage of the process. This involves conducting thorough hazard assessments, such as HAZOP (Hazard and Operability Analysis), to identify and mitigate potential risks. Engineering controls, such as pressure relief systems and interlocks, are incorporated to enhance operational safety. Emergency response protocols and compliance with industrial safety standards are established to address potential incidents. Regular safety audits and real-time monitoring ensure that the system operates reliably and securely under all conditions.',
  },
];

const Process = () => (
  <SubsystemPage
    heroImage={hero}
    title='Process Simulation'
    sections={sections}
    action={
      <a
        href='https://process-simulation-dashboard-yo3f.vercel.app/'
        target='_blank'
        rel='noopener noreferrer'
        className='btn-primary normal-case tracking-normal text-sm sm:text-base'
      >
        Simulate 1D Isothermal Packed-Bed Adsorption
        <FiExternalLink aria-hidden='true' className='h-4 w-4' />
      </a>
    }
  />
);

export default Process;
