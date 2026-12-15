import React from 'react';
import SubsystemPage from '../components/SubsystemPage';
import hero from '../assets/Control.jpg';
import co2 from '../assets/co2.webp';
import loop from '../assets/loop.webp';
import iot from '../assets/iot.webp';

const sections = [
  {
    title: 'Continuous CO₂ Monitoring Device',
    image: co2,
    alt: 'CO₂ monitoring device',
    text: 'This involves the design and integration of a real-time CO₂ monitoring system to track the concentration of CO₂ throughout the process. The monitoring device uses sensors to measure CO₂ levels and provides instant feedback to ensure the process operates within desired parameters. The data collected is used to evaluate system efficiency and detect anomalies, enabling quick corrective actions to maintain optimal performance.',
  },
  {
    title: 'Control Loops in the System',
    image: loop,
    alt: 'Control loop diagram',
    text: 'Control loops are implemented to automate key process operations and maintain stability. These loops use sensors, controllers, and actuators to regulate critical parameters such as pressure, temperature, and flow rates. By employing Proportional-Integral-Derivative (PID) controllers, the system ensures precise adjustments and prevents deviations that could affect performance or safety. These automated loops enhance reliability and reduce the need for manual intervention.',
  },
  {
    title: 'Internet of Things (IoT)',
    image: iot,
    alt: 'IoT system diagram',
    text: 'IoT technology is integrated to enable remote monitoring and control of the system. Sensors and devices are connected to a central cloud-based platform that collects, processes, and visualizes data in real time. This allows for predictive maintenance, process optimization, and remote diagnostics. IoT integration also facilitates seamless communication between different subsystems, ensuring a coordinated and efficient operation.',
  },
];

const Controls = () => (
  <SubsystemPage heroImage={hero} title='Design & Control' sections={sections} />
);

export default Controls;
