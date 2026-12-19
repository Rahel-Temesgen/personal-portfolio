import projectManager from './assets/project-manager.png'
import glamourStore from './assets/glamour-store.png'
import calendar from './assets/calendar.png'
import quotes from './assets/10-quotes.png'
import netflix from './assets/netflix.png'
import bookList from './assets/bookList.png'
import calculator from './assets/calculator.png'
import colorHex from './assets/color-hex.png'
import nanaCookie from './assets/nana-cookie.png'
import {
  FaHome,
  FaLaptop,
  FaUser,
  FaTelegram,
  FaGithub,
  FaRegEnvelope,
  FaLinkedin,
} from 'react-icons/fa'

const navigation = [
  { name: 'Home', path: '/', icon: <FaHome /> },
  { name: 'Projects', path: '/projects', icon: <FaLaptop /> },
  { name: 'About', path: '/about', icon: <FaUser /> },
  { name: 'Contact', path: '/lets-talk', icon: <FaRegEnvelope /> },
]

const contacts = [
  {
    name: 'GitHub',
    url: 'https://github.com/Rahel-Temesgen',
    icon: <FaGithub />,
    handle: '@Rahel-Temesgen',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rahel-temesgen-1b3267343/',
    icon: <FaLinkedin />,
    handle: 'Rahel Temesgen',
  },
  {
    name: 'Email',
    url: 'mailto:racheltemesgen13716@gmail.com',
    icon: <FaRegEnvelope />,
    handle: 'racheltemesgen13716@gmail.com',
  },
  {
    name: 'Telegram',
    url: 'https://t.me/RahelTn',
    icon: <FaTelegram />,
    handle: '@RahelTn',
  },
]

const skills = [
  'HTML',
  'CSS',
  'Tailwind CSS',
  'JavaScript',
  'React',
  'Next.js',
  'Git',
  'TypeScript',
]

const projects = [
  {
    id: 1,
    image: projectManager,
    name: 'Project Management Dashboard',
    onlineAddress: 'https://project-management-dashboard-2p9t.vercel.app/',
    githubLink:
      'https://github.com/Rahel-Temesgen/project-management-dashboard',
    description:
      'A project management dashboard that lets users organize projects, track tasks and subtasks, manage teammates and deadlines, and monitor progress in one workspace.',
    tags: [
      'Next.js',
      'React',
      'JavaScript',
      'CSS',
      'Local Storage',
      'Lucide React',
    ],
  },
  {
    id: 2,
    image: glamourStore,
    name: 'Glamour Store',
    onlineAddress: 'https://glamour-store-silk.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/glamour-store',
    description:
      "A clean calendar widget that automatically displays the current day, date, month, and year using JavaScript's Date API.",
    tags: [
      'Next.js',
      'React',
      'JavaScript',
      'CSS',
      'DummyJSON API',
      'Local Storage',
    ],
  },
  {
    id: 3,
    image: netflix,
    name: 'Netflix UI Clone',
    onlineAddress: 'https://netflix-clone-nextjs-eight-kohl.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/netflix-clone-nextjs',
    description:
      'A responsive Netflix UI clone powered by Next.js and the TMDB API, featuring dynamic movie sliders, detailed media breakdowns, and a seamless streaming-inspired experience.',
    tags: ['Next.js', 'TMDB API', 'Responsive'],
  },
  {
    id: 4,
    image: calculator,
    name: 'Smart Calculator',
    onlineAddress: 'https://advanced-calculator-project.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/advanced-calculator-project',
    description:
      'A fully functional calculator that performs accurate mathematical operations using custom JavaScript logic and expression handling.',
    tags: ['JavaScript', 'Logic', 'UI'],
  },
  {
    id: 5,
    image: colorHex,
    name: 'Random Color Generator',
    onlineAddress: 'https://color-hex-project-colorswithhex.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/color-hex-project',
    description:
      'Generate random colors instantly, view their HEX values, and explore different color combinations for design inspiration.',
    tags: ['JavaScript', 'Creative', 'Tool'],
  },
  {
    id: 6,
    image: quotes,
    name: '10 Quotes',
    onlineAddress: 'https://10-quotes-project.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/10-quotes-project',
    description:
      'Discover inspiring quotes from well-known figures, with options to copy the text, share it on X, or listen using text-to-speech.',
    tags: ['JavaScript', 'Web API', 'UX'],
  },
  {
    id: 7,
    image: calendar,
    name: "Today's Calendar",
    onlineAddress: 'https://todays-calendar.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/todays-calendar',
    description:
      "A clean calendar widget that automatically displays the current day, date, month, and year using JavaScript's Date API.",
    tags: ['JavaScript', 'Date API', 'UI'],
  },
  {
    id: 8,
    image: bookList,
    name: 'Book Manager',
    onlineAddress: 'https://booklist-two-chi.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/BookList',
    description:
      'A simple book management application that lets users add books to a reading list and remove them when no longer needed.',
    tags: ['JavaScript', 'CRUD', 'DOM'],
  },
  {
    id: 9,
    image: nanaCookie,
    name: 'Nana Cookie',
    onlineAddress: 'https://nana-cookie.vercel.app/',
    githubLink: 'https://github.com/Rahel-Temesgen/nana-cookie',
    description:
      'A responsive, cookie website built entirely with semantic HTML and custom CSS. It showcases a clean, and minimal with warm color design.',
    tags: ['HTML', 'CSS'],
  },
]

export { skills, contacts, projects, navigation }
