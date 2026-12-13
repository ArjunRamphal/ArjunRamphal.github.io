import sweOnePage from '../assets/cv/Arjun_Ramphal_CV_Software_Engineering.pdf?url';
import sweTwoPage from '../assets/cv/Arjun_Ramphal_CV_2Page_Software_Engineering.pdf?url';
import aiOnePage from '../assets/cv/Arjun_Ramphal_CV_AI_Data_Cloud.pdf?url';
import aiTwoPage from '../assets/cv/Arjun_Ramphal_CV_2Page_AI_Data_Cloud.pdf?url';
import cyberOnePage from '../assets/cv/Arjun_Ramphal_CV_Cybersecurity.pdf?url';
import cyberTwoPage from '../assets/cv/Arjun_Ramphal_CV_2Page_Cybersecurity.pdf?url';

export const cvTracks = [
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    description: 'Full-stack, desktop and Android development with C#, Python, Kotlin and React.',
    versions: [
      { id: '1-page', label: '1-page CV', pages: 1, href: sweOnePage },
      { id: '2-page', label: 'Detailed CV', pages: 2, href: sweTwoPage },
    ],
  },
  {
    id: 'ai-data-cloud',
    title: 'AI, Data & Cloud',
    description: 'Machine learning, computer vision, IoT data systems and Azure cloud fundamentals.',
    versions: [
      { id: '1-page', label: '1-page CV', pages: 1, href: aiOnePage },
      { id: '2-page', label: 'Detailed CV', pages: 2, href: aiTwoPage },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description: 'ISC2 CC certified, network security, cloud hardening and secure systems.',
    versions: [
      { id: '1-page', label: '1-page CV', pages: 1, href: cyberOnePage },
      { id: '2-page', label: 'Detailed CV', pages: 2, href: cyberTwoPage },
    ],
  },
];
