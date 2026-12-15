import React from 'react';
import SubsystemPage from '../components/SubsystemPage';
import hero from '../assets/Res.jpg';
import adb from '../assets/adb.jpg';
import uti from '../assets/uti.jpg';
import data from '../assets/data.jpg';

const sections = [
  {
    title: 'Adsorbent Modification',
    image: adb,
    alt: 'Diagram of adsorption and desorption on an adsorbent surface',
    text: 'This involves enhancing adsorbent properties to improve CO₂ capture. Key tasks include functionalizing adsorbents with chemical groups or nanoparticles to increase selectivity and capacity, optimizing their stability under operational conditions, and improving regeneration efficiency for energy-efficient CO₂ release. Rigorous testing under real-world conditions ensures the adsorbents meet performance requirements and identify areas for improvement.',
  },
  {
    title: 'Utilization',
    image: uti,
    alt: 'Diagram of captured CO₂ converted into fuels and products',
    text: 'Captured CO₂ is applied to produce valuable products. In methane synthesis, CO₂ reacts with renewable hydrogen in a catalytic reactor (via the Sabatier process) to produce methane. The process includes optimizing conditions like temperature, pressure, and catalyst selection. For cement manufacturing, CO₂ is used in concrete curing or mineralization to form carbonates, enhancing material durability and reducing emissions. Both applications focus on achieving efficient integration, scalability, and economic viability.',
  },
  {
    title: 'Data Analysis',
    image: data,
    alt: 'Data analysis process illustration',
    text: 'Data analysis evaluates adsorbent performance and utilization efficiency. It involves studying adsorption capacity, selectivity, and kinetics using models like Langmuir and Freundlich isotherms. For utilization, the focus is on conversion efficiency, energy use, and product yield. Economic and environmental assessments, including cost-benefit and life-cycle analyses, provide insights to refine processes and enhance overall system efficiency.',
  },
];

const Research = () => (
  <SubsystemPage heroImage={hero} title='Research & Development' sections={sections} />
);

export default Research;
