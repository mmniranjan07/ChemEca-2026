import React from 'react';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/motion';

const ContactCard = ({ icon: Icon, title, children }) => (
  <div className='card card-hover flex h-full flex-col items-center p-6 text-center sm:p-8'>
    <span className='flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent'>
      <Icon className='h-5 w-5' aria-hidden='true' />
    </span>
    <h2 className='mt-4 font-display text-lg font-semibold text-ink'>{title}</h2>
    <div className='mt-3 space-y-2 text-sm leading-relaxed text-zinc-300'>{children}</div>
  </div>
);

const Contact = () => (
  <div className='page-container pb-16 pt-32 md:pt-40'>
    <Reveal className='mx-auto max-w-2xl text-center'>
      <p className='eyebrow mb-4'>Contact us</p>
      <h1 className='heading-lg'>We’d Love to Hear From You</h1>
      <p className='body-text mt-6'>
        Have questions, feedback, or ideas? Reach out to us anytime—we’ll get back to you as soon as possible.
      </p>
    </Reveal>

    <RevealGroup className='mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4' stagger={0.08}>
      <RevealItem>
        <ContactCard icon={FiPhone} title='Phone'>
          <p>
            Omkumar Anghan:{' '}
            <a href='tel:+919727150696' className='link-accent'>
              9727150696
            </a>
          </p>
          <p>
            Jayant Deshmukh:{' '}
            <a href='tel:+919518340057' className='link-accent'>
              9518340057
            </a>
          </p>
        </ContactCard>
      </RevealItem>
      <RevealItem>
        <ContactCard icon={FiMail} title='Email'>
          <a href='mailto:chemeca.iitb@gmail.com' className='link-accent break-all'>
            chemeca.iitb@gmail.com
          </a>
        </ContactCard>
      </RevealItem>
      <RevealItem>
        <ContactCard icon={FiMapPin} title='Address'>
          <p>ChemEca Lab, F3 Shed, Chemical Engineering, IIT Bombay, Powai, Mumbai, Maharashtra, India - 400076</p>
        </ContactCard>
      </RevealItem>
      <RevealItem>
        <ContactCard icon={FiClock} title='Lab Hours'>
          <p>Mon - Sun: 10:00 AM - 12:00 PM</p>
        </ContactCard>
      </RevealItem>
    </RevealGroup>
  </div>
);

export default Contact;
