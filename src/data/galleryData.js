// Import all 30 real NGO images
import awardshow from '../assets/images/awardshow.png';
import certificate1 from '../assets/images/certificate1.png';
import certificate2 from '../assets/images/certificate2.png';
import certificate3 from '../assets/images/certificate3.png';
import functionImg from '../assets/images/function.png';
import img1 from '../assets/images/img1.png';
import img12 from '../assets/images/img12.png';
import img2 from '../assets/images/img2.png';
import img22 from '../assets/images/img22.png';
import img3 from '../assets/images/img3.png';
import img4 from '../assets/images/img4.png';
import img9 from '../assets/images/img9.png';
import logo from '../assets/images/logo.png';
import owner from '../assets/images/owner.png';
import owner1 from '../assets/images/owner1.png';
import owner2 from '../assets/images/owner2.png';
import place from '../assets/images/place.png';
import sonfofounder from '../assets/images/sonfofounder.jpeg';
import sonoffounder1 from '../assets/images/sonoffounder1.jpeg';
import temple from '../assets/images/temple.png';
import work1 from '../assets/images/work1.png';
import work2 from '../assets/images/work2.png';
import work3 from '../assets/images/work3.png';
import working1 from '../assets/images/working1.png';
import working2 from '../assets/images/working2.png';
import working3 from '../assets/images/working3.png';
import working4 from '../assets/images/working4.png';
import working5 from '../assets/images/working5.png';
import working6 from '../assets/images/working6.png';
import yoga from '../assets/images/yoga.png';

// Logo export
export const logoImg = logo;

// Founder images
export const founderImages = [
  {
    id: 'founder-portrait',
    src: owner,
    title: 'Smt. Ramvati Kasana',
    role: 'Founder of RKCT',
    caption: 'Dedicated her life to the service, compassion, and uplifting of underprivileged communities.'
  },
  {
    id: 'founder-legacy',
    src: owner1,
    title: 'Tribute to Founder Smt. Ramvati Kasana',
    role: 'Legacy Celebration',
    caption: 'Her values and teachings are the guiding force behind every initiative of the trust today.'
  }
];

// Chairman images
export const chairmanImages = [
  {
    id: 'chairman-portrait',
    src: sonfofounder,
    title: 'Er. K.P. Singh Kasana',
    role: 'Chairman & Visionary Leader',
    caption: 'Entrepreneur, philanthropist, and social leader, guiding the trust to make a massive impact.'
  },
  {
    id: 'chairman-office',
    src: sonoffounder1,
    title: 'Leading the Mission Forward',
    role: 'Chairman at Work',
    caption: 'Guiding the administrative and execution teams of the Rajour Pilot College and RKCT initiatives.'
  },
  {
    id: 'chairman-public',
    src: owner2,
    title: 'Community Interaction',
    role: 'National Vice President of Akhil Bharatiya Gurjar Mahasabha',
    caption: 'Interacting with citizens and community leaders to plan welfare programs.'
  }
];

// Main gallery array
export const galleryImages = [
  // Healthcare
  {
    id: 'hc-camp-1',
    src: working1,
    category: 'Healthcare',
    title: 'Rural Health Camp',
    description: 'Providing free checkups, consultations, and medicines to villagers in remote areas.',
    size: 'tall'
  },
  {
    id: 'hc-camp-2',
    src: working2,
    category: 'Healthcare',
    title: 'Doctor Consultations',
    description: 'Specialist doctors examining patients during a medical camp organized by RKCT.',
    size: 'normal'
  },
  {
    id: 'hc-camp-3',
    src: working3,
    category: 'Healthcare',
    title: 'Free Diagnostics',
    description: 'Providing blood pressure, sugar, and general diagnostics at zero cost to families.',
    size: 'wide'
  },
  {
    id: 'hc-camp-4',
    src: working4,
    category: 'Healthcare',
    title: 'Patient Care & Nursing',
    description: 'Healthcare staff providing dedicated support and guidance to elderly patients.',
    size: 'normal'
  },
  {
    id: 'hc-camp-5',
    src: working5,
    category: 'Healthcare',
    title: 'Health Education Camp',
    description: 'Special health awareness session focusing on hygiene, nutrition, and wellness.',
    size: 'normal'
  },
  {
    id: 'hc-camp-6',
    src: working6,
    category: 'Healthcare',
    title: 'Pediatric Care Program',
    description: 'Special medical camp organized for infants and young children in rural sectors.',
    size: 'tall'
  },
  {
    id: 'hc-yoga',
    src: yoga,
    category: 'Healthcare',
    title: 'Yoga & Wellness Session',
    description: 'Community yoga camp teaching physical fitness, mental peace, and traditional wellness methods.',
    size: 'wide'
  },

  // Education
  {
    id: 'edu-school-1',
    src: img1,
    category: 'Education',
    title: 'School Material Distribution',
    description: 'Supporting students from underprivileged families with free school bags, notebooks, and pens.',
    size: 'wide'
  },
  {
    id: 'edu-scholarship',
    src: img2,
    category: 'Education',
    title: 'Scholarship Presentation',
    description: 'Er. K.P. Singh Kasana awarding academic scholarships to talented students to pursue higher studies.',
    size: 'normal'
  },
  {
    id: 'edu-girls',
    src: img3,
    category: 'Education',
    title: 'Girl Child Education Support',
    description: 'Special initiative targeting the enrollment and retention of girls in secondary education.',
    size: 'tall'
  },
  {
    id: 'edu-skill',
    src: img4,
    category: 'Education',
    title: 'Skill Development Session',
    description: 'Empowering youth and women with job-oriented skills and vocational training courses.',
    size: 'normal'
  },
  {
    id: 'edu-college',
    src: place,
    category: 'Education',
    title: 'Rajour Pilot College Campus',
    description: 'A key educational hub managed by Chairman Er. K.P. Singh Kasana, promoting quality rural education.',
    size: 'wide'
  },
  {
    id: 'edu-function',
    src: functionImg,
    category: 'Education',
    title: 'Annual College Function',
    description: 'Celebrating academic excellence and cultural heritage with students and community leaders.',
    size: 'normal'
  },

  // Welfare & Social Activities
  {
    id: 'wf-blanket',
    src: work1,
    category: 'Welfare',
    title: 'Annual Blanket Distribution Drive',
    description: 'Supporting underprivileged families and the homeless with warm blankets during harsh winters.',
    size: 'tall'
  },
  {
    id: 'wf-marriage',
    src: work2,
    category: 'Welfare',
    title: 'Marriage Financial Assistance',
    description: 'Helping poor families arrange marriages of their daughters by providing essential materials and financial support.',
    size: 'wide'
  },
  {
    id: 'wf-food',
    src: work3,
    category: 'Welfare',
    title: 'Community Food Distribution',
    description: 'Organizing nutrition drives and food distribution camps for families in drought-prone or poor zones.',
    size: 'normal'
  },

  // Awards
  {
    id: 'aw-atal-show',
    src: awardshow,
    category: 'Awards',
    title: 'National Atal Award Ceremony',
    description: 'Er. K.P. Singh Kasana receiving the prestigious Atal Award in recognition of outstanding social services.',
    size: 'wide'
  },
  {
    id: 'aw-cert-1',
    src: certificate1,
    category: 'Awards',
    title: 'Atal Award Certificate Detail',
    description: 'Certificate presented by national leaders acknowledging the humanitarian works of RKCT.',
    size: 'normal'
  },
  {
    id: 'aw-cert-2',
    src: certificate2,
    category: 'Awards',
    title: 'Atal Award Honor Roll',
    description: 'Official seal and recognition detail of the National Leadership and Social Excellence award.',
    size: 'tall'
  },
  {
    id: 'aw-cert-3',
    src: certificate3,
    category: 'Awards',
    title: 'Atal Award Commemoration',
    description: 'Memento detail marking Er. K.P. Singh Kasana\'s appointment and contributions to national social welfare.',
    size: 'normal'
  },

  // Events & Leadership
  {
    id: 'ev-gathering-1',
    src: img9,
    category: 'Events',
    title: 'Community Awareness Camp',
    description: 'Public awareness drive on fundamental rights, clean environment, and sustainable development.',
    size: 'wide'
  },
  {
    id: 'ev-gathering-2',
    src: img12,
    category: 'Events',
    title: 'Public Welfare Program',
    description: 'Gathering of trust volunteers, community heads, and citizens to launch healthcare welfare projects.',
    size: 'normal'
  },
  {
    id: 'ev-temple',
    src: temple,
    category: 'Events',
    title: 'Temple Social Gathering',
    description: 'Promoting community harmony, traditional values, and cultural exchange during religious celebrations.',
    size: 'wide'
  },
  {
    id: 'ld-meeting',
    src: img22,
    category: 'Leadership',
    title: 'College Management Board Meeting',
    description: 'Er. K.P. Singh Kasana presiding over college management board to discuss academic upgrades.',
    size: 'normal'
  }
];

// Testimonials data
export const testimonials = [
  {
    id: 't-1',
    name: 'Dr. Ramesh Sharma',
    role: 'Chief Medical Volunteer',
    content: 'Serving with RKCT has been a life-changing experience. The medical camps reach areas where basic healthcare is non-existent, bringing hope and vital treatments to families in need.'
  },
  {
    id: 't-2',
    name: 'Sushma Devi',
    role: 'Skill Training Beneficiary',
    content: 'RKCT did not just give me support; they taught me sewing and basic accounting. Today, I run my own tailoring shop and support my two children. I am self-reliant and proud.'
  },
  {
    id: 't-3',
    name: 'Rajesh Kumar Gurjar',
    role: 'Scholarship Recipient',
    content: 'Without the educational support and college scholarship from Er. K.P. Singh Kasana, I would have had to drop out. Today, I am graduating with an engineering degree.'
  },
  {
    id: 't-4',
    name: 'Kamla Bai',
    role: 'Welfare Beneficiary',
    content: 'Every year, during the freezing winter nights, RKCT blankets save lives in our village. Their marriage financial support also helped us perform my daughter’s wedding honorably.'
  }
];

// Impact statistics counters
export const impactStats = [
  { value: 50000, suffix: '+', label: 'Lives Impacted' },
  { value: 500, suffix: '+', label: 'Medical Camps' },
  { value: 10000, suffix: '+', label: 'Families Supported' },
  { value: 2000, suffix: '+', label: 'Students Assisted' },
  { value: 1000, suffix: '+', label: 'Women Empowered' }
];

// Gallery Filter Categories
export const galleryCategories = [
  { id: 'all', label: 'All Activities' },
  { id: 'Healthcare', label: 'Healthcare' },
  { id: 'Education', label: 'Education' },
  { id: 'Welfare', label: 'Welfare' },
  { id: 'Awards', label: 'Awards' },
  { id: 'Events', label: 'Events' },
  { id: 'Leadership', label: 'Leadership' }
];
