import word from './assets/word1.png'
import finder from './assets/IdFinder1.png'
import weather from './assets/weather.jpg'
import projBlog from './assets/proj-blog.jpg'
import projMl from './assets/proj-ml.jpg'
import projPaste from './assets/proj-paste.jpg'
import projNotes from './assets/proj-notes.jpg'
import projDsa from './assets/proj-dsa.jpg'
import certClaude from './assets/cert-claude.jpg'
import certAws from './assets/cert-aws.jpg'
import certNokia from './assets/cert-nokia.jpg'
import certConf from './assets/certf1.jpeg'
import certAiml from './assets/certf2.jpeg'

const GH = 'https://github.com/Rohit-Kumar-CS'

export const profile = {
  name: 'Rohit Kumar',
  email: 'rk.rohitkumar.tech@gmail.com',
  phone: '+91 8392822055',
  phoneLabel: '(+91) 8392822055',
  github: GH,
  linkedin: 'https://www.linkedin.com/in/rohit-kumar-8b3018392',
  instagram: 'https://www.instagram.com/rohit_lohiwal?igsh=MXQ5cnBoaGpxNmFudw==',
  resume: '/Rohit_Kumar_Resume.pdf',
}

// image: preview picture. cover:true fills the card (generated previews); otherwise the picture is fitted inside (screenshots).
export const projects = [
  {
    title: 'Community Blog Portal',
    desc: 'Blog platform with email and GitHub sign-in, password reset and a real-time post feed.',
    tech: ['JavaScript', 'Firebase Auth', 'Firestore'],
    live: 'https://community-portal-blog.vercel.app/index.html',
    code: `${GH}/community-portal-blog`,
    image: projBlog,
    cover: true,
    featured: true,
  },
  {
    title: 'Telecom AI & ML Projects',
    desc: 'Churn and ARPU prediction, customer segmentation, anomaly detection, sentiment analysis and ETL pipelines.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'MySQL'],
    code: `${GH}/AI-Nokia`,
    image: projMl,
    cover: true,
    featured: true,
  },
  {
    title: 'Paste App',
    desc: 'Create, edit, search, copy and share text snippets, with state managed by Redux Toolkit.',
    tech: ['React', 'Redux Toolkit', 'Tailwind'],
    live: 'https://react-notes-server.vercel.app',
    code: `${GH}/react-notes-server`,
    image: projPaste,
    cover: true,
  },
  {
    title: 'Weather App',
    desc: 'Live weather for any city using the OpenWeatherMap API.',
    tech: ['JavaScript', 'REST API'],
    live: 'https://weather-app-using-openweathermap-ap.vercel.app/',
    code: `${GH}/weather-app-using-openweathermap-api-main`,
    image: weather,
  },
  {
    title: 'Word Guessing Game',
    desc: 'Browser-based Wordle clone with game logic, validation and scoring.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    live: 'https://wordle-clone-gamma-snowy.vercel.app/',
    code: `${GH}/Wordle_Clone`,
    image: word,
  },
  {
    title: 'GitHub User Finder',
    desc: 'Search any GitHub username and see their profile details through the GitHub REST API.',
    tech: ['JavaScript', 'REST API'],
    live: 'https://webpage-using-api.vercel.app/',
    code: `${GH}/webpage-using-api`,
    image: finder,
  },
  {
    title: 'React Notes App',
    desc: 'Add, edit and delete notes, saved in local storage.',
    tech: ['React', 'JavaScript'],
    live: 'https://react-notes-app-main-rho.vercel.app',
    code: `${GH}/react-notes-app-main`,
    image: projNotes,
    cover: true,
  },
  {
    title: 'DSA Practice',
    desc: 'Data structures and algorithms in C++ and Python: sorting, recursion, linked lists, stacks and queues.',
    tech: ['C++', 'Python'],
    code: `${GH}/DSA`,
    image: projDsa,
    cover: true,
  },
]

// newest first
export const certificates = [
  {
    id: 1,
    title: 'Claude Code 101',
    issuer: 'Claude Academy (Anthropic), course completion badge',
    date: '3 Dec 2026',
    tag: 'Course badge',
    color: 'text-orange-300 bg-orange-400/10 border-orange-400/30',
    imageUrl: certClaude,
    verifyUrl: 'https://academy.claude.com/verify/ef2fc0894765c5960fa0399f36990289',
  },
  {
    id: 2,
    title: 'AWS Cloud Workshop',
    issuer: 'Technical Guftgu at Gautam Buddha University, 3-hour workshop',
    date: '25 Nov 2026',
    tag: 'Workshop',
    color: 'text-amber-300 bg-amber-400/10 border-amber-400/30',
    imageUrl: certAws,
  },
  {
    id: 3,
    title: 'AI & ML Advance',
    issuer: 'Nokia Solutions and Networks India, implemented by Telecom Sector Skill Council (TSSC)',
    date: '2 Nov 2026',
    tag: 'Course',
    color: 'text-blue-300 bg-blue-400/10 border-blue-400/30',
    imageUrl: certNokia,
  },
  {
    id: 4,
    title: 'AI & Indian Knowledge Systems',
    issuer: 'International Conference, Gautam Buddha University (supported by ICPR, Delhi)',
    date: '6–8 Nov 2025',
    tag: 'Conference',
    color: 'text-violet-300 bg-violet-400/10 border-violet-400/30',
    imageUrl: certConf,
  },
  {
    id: 5,
    title: 'AI with Machine Learning Workshop',
    issuer: 'Remark Skill Education × Thomso 2024, IIT Roorkee',
    date: '21–22 Sept 2024',
    tag: 'Workshop',
    color: 'text-sky-300 bg-sky-400/10 border-sky-400/30',
    imageUrl: certAiml,
  },
]

export const stats = [
  { value: '8+', label: 'Projects on GitHub' },
  { value: '8.35', label: 'CGPA in MCA' },
  { value: String(certificates.length), label: 'Certifications' },
]
