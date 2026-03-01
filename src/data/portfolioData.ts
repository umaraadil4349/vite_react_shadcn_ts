export const IMAGES = {
  hero: 'https://d64gsuwffb70l.cloudfront.net/6991b4811e10c3c6ba3c3133_1771156709836_6ff95a57.png',
  profile: 'https://drive.google.com/uc?export=view&id=1Qp3p8j30x4O6V3c8ZZHM5mRfaz-wF6oB',
};

export type ProjectCategory = 'All' | 'Leadership'| 'Science' | 'Technology' | 'Engineering' | 'Mathematics';

export interface Project {
  id: number;
  title: string;
  description: string;
  category: ProjectCategory;
  image: string;
  tags: string[];
  year: string;
  details: string;
  outcome: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Singapore Invention Convention',
    description: 'Designed and Built a solution to counter noise pollution created by airplanes in the vicinity using a tessalation.',
    category: 'Engineering',
    image: '/images/SIC.png',
    tags: ['SoraAura', 'Problem Solving', 'Critical Thinking', 'Innovative Thinking'],
    year: '2025',
    details: 'An Engineering Innovation for those who live in aircraft noise zones, enabling them with better lifestyle and mental wellbeing  .',
    outcome: 'Achieved Young Change Makers Award',
  },
  {
    id: 2,
    title: 'WCA Oceanic Championship',
    description: 'Took part in the Australian Speed Cubing Competition, representing Singapore on a global stage',
    category: 'Science',
    image: '/images/Speedcubing.png',
    tags: ['Rubiks Cube', 'Speed Cubing', 'Melbourne, Australia', ],
    year: '2022',
    details: 'Clocked in a staggerring time of 56 seconds, at the mere age of 8 in a global competition',
    outcome: 'Representing of country on a global scale',
  },
  {
    id: 3,
    title: 'Emerging Innovator (Leader)',
    description: 'Built a machine learning and aritifical intelligence based model to solve real world issues ',
    category: 'Technology',
    image: '/images/brightchamps.png',
    tags: ['Project Management', 'Engineering', 'Leadership in Innovation'],
    year: '2025',
    details: 'Completed codes for a smart dustbin that is able to categorize waste effectively and efficiently, which can significantly reduce manpower constraints today',
    outcome: 'Certificate of Achievement – Emerging Innovator (Leader), Certified by MIT, IIM and IIT. ',
  },
  {
    id: 4,
    title: 'Edusave Award for Achievement, Good leadership and Service (EAGLES)',
    description: 'Awarded the Eagles Award by Minister Edwin Tong',
    category: 'Leadership',
    image: '/images/edusave.png',
    tags: ['Service', 'Leadership', 'Performance Excellence'],
    year: '2025',
    details: 'Organised School-wide events and collaborated with principals,teachers and peers, resulting in this achievement',
    outcome: 'Received edusave Award for Achievement, Good Leadership and Service',
  },
  {
    id: 5,
    title: 'Prefectorial Board: School Prefect ',
    description: 'Supported school events (e.g., celebrations, briefings) by guiding students and helping with logistics',
    category: 'Leadership',
    image: '/images/leadership.png',
    tags: ['Leadership', 'Prefect', 'School Leader',],
    year: '2023-2026',
    details: 'Assisted teachers in managing school activities and relaying important announcements.',
    outcome: 'Serves the school as School Prefect.',
  },
  {
    id: 6,
    title: 'Sony Creative Science Award',
    description: 'Recognized for innovative thinking and strong problem-solving skills in science-based projects.',
    category: 'Science',
    image: '/images/scienceaward.png',
    tags: ['Innovation', 'Critical Thinking', 'Problem Solving', 'Research'],
    year: '2024',
    details: 'Developed and presented a creative scientific solution, demonstrating analytical reasoning, experimentation, and presentation skills.',
    outcome: 'Best Effort in desiging and making a creative toy.',
  },
  {
    id: 7,
    title: 'Thanksgiving and School Prize Presentation Day Emcee',
    description: 'Selected as Master of Ceremonies for major school events, showcasing leadership and confident public speaking.',
    category: 'Leadership',
    image: '/images/emcee.png',
    tags: ['Public Speaking', 'Leadership', 'Communication', 'Event Management'],
    year: '2023',
    details: 'Managed event flow, coordinated with teachers, and addressed large audiences while maintaining professionalism and clarity.',
    outcome: 'Successfully hosted the event with smooth transitions and high audience engagement, contributing to a well-organized and professionally executed ceremony.',
  },
  {
    id: 8,
    title: 'Green Leader ',
    description: 'Led environmental initiatives to promote sustainability and awareness within the school community.',
    category: 'Leadership',
    image: '/images/greenleader.png',
    tags: ['Sustainability', 'Leadership', 'Initiative', 'Teamwork'],
    year: '2025',
    details: 'Organized eco-campaigns and encouraged responsible practices, strengthening project coordination and team leadership skills.',
    outcome: 'Worked with teachers and student leaders to encourage environmentally friendly habits in school. ',
  },
  {
    id: 9,
    title: 'Cannosa School Band',
    description: 'Active percussion player contributing to school performances and musical events.',
    category: 'Leadership',
    image: '/images/band.png',
    tags: ['Teamwork', 'Discipline', 'Performance', 'Collaboration'],
    year: '2025',
    details: 'Developed rhythm precision, discipline, and collaboration through consistent rehearsals and live performances.',
    outcome: 'Took part in various school performances, showcasing talent with pride and dedication ',
  },
  {
    id: 10,
    title: 'Schoool Ambassador',
    description: 'Represented the school in official events, welcoming international visitors and distinguished guests.',
    category: 'Leadership',
    image: '/images/schambasador.png',
    tags: ['Representation', 'Communication', 'Confidence', 'Cultural Awareness'],
    year: '2025',
    details: 'Engaged with visiting Hong Kong students and formally welcomed Pope Francis, demonstrating diplomacy and confident communication.',
    outcome: 'Served as the official school representative, and gained insightful information about cross-cultural awareness',
  },
  {
    id: 11,
    title: 'Entrepreneurship',
    description: 'Developed a business proposal to sell pins in school, and earned over $100 for school community projects.',
    category: 'Mathematics',
    image: '/images/entre.png',
    tags: ['Strategic Thinking', 'Creativity', 'Business Development', 'Initiative'],
    year: '2024-2025',
    details: 'Researched and brainstormed ideas for earning passive income. Decided to venture into fractional ownership of properties in Australia. ',
    outcome: 'Certificate of Excellence for successfully completing 30 hours of class on Financial Literacy - Beginner',
  },
  {
    id: 12,
    title: 'Infocomm Club',
    description: 'Focusing on programmable electronic circuits, sensor integration based on sensor responses',
    category: 'Technology',
    image: '/images/ifc.png',
    tags: ['Logical Thinking', 'Collaboration', 'Digital Skills', 'Technology'],
    year: '2024-2025',
    details: 'Developed app ideas as part of CCA project',
    outcome: 'Obtained 90% rating for Automation with AI and Machine Learning for Robots ',
  },
];

export interface Achievement {
  id: number;
  title: string;
  organisation: string;
  year: string;
  type: 'gold' | 'silver' | 'bronze' | 'distinction' | 'merit' | 'special';
  description: string;
}

export const achievements: Achievement[] = [
  { id: 1, title: 'Edusave Award for Achievement, Good leadership and Service (EAGLES)', organisation: 'Ministry of Education (MOE)', year: '2025', type: 'gold', description: 'Showcases consistent dedication and leadership skills.' },
  { id: 2, title: 'Young Change Makers Award', organisation: 'Singapore Invention Convention', year: '2025', type: 'gold', description: 'Created SoraAura to mitigate impacts of noise pollution.' },
  { id: 3, title: 'Top Student in school (Best in Science Award)', organisation: 'Cannosa Catholic Primary School',year: '2025', type: 'distinction', description: 'Top student in cohort for science.' },
  { id: 4, title: 'Best Performer in Designated Hearing Loss Program (DHLP)', organisation: 'Cannosa Catholic Primary School', year: '2025', type: 'distinction', description: 'Top 5% of all participants in Asia-Pacific' },
  { id: 5, title: 'Winner of School Science Championship Competition', organisation: 'Cannosa Catholic Primary School', year: '2025', type: 'merit', description: 'Top in Science Competition' },
  { id: 6, title: 'Winner of School Maths Championship Competition', organisation: 'Cannosa Catholic Primary School', year: '2024', type: 'silver', description: 'Top in Mathematics Competition' },
  { id: 7, title: 'Edusave Merit Bursary Award', organisation: 'Ministry of Education (MOE)', year: '2023-2024', type: 'gold', description: 'Awarded  by MOE for constant hardwork and passion for learning.' },
  { id: 8, title: 'Talent Discovery Certificate', organisation: 'BrightCHAMPS', year: '2024', type: 'special', description: 'Top 10 percentile in Technology Aptitude, Certified by MIT, IIM and IIT' },
  { id: 9, title: 'Certificate of Achievement – Emerging Innovator (Leader)', organisation: 'BrightCHAMPS', year: '2025', type: 'merit', description: 'Awarded for Innovative and Inventive thinking' },
  { id: 10, title: 'Sony Creative Science Award ', organisation: 'Sony', year: '2024', type: 'special', description: 'Best Effort in designing and making a creative toy' },
];

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Technology' | 'Science' | 'Mathematics' | 'Engineering';
}

export const skills: Skill[] = [
  { name: 'Coding & Programming', level: 85, category: 'Technology' },
  { name: 'Hardware Interaction', level: 82, category: 'Technology' },
  { name: 'Digital Literacy', level: 78, category: 'Technology' },
  { name: 'Artificial Intelligence (AI)', level: 88, category: 'Technology' },
  { name: 'Machine Learning (ML)', level: 70, category: 'Technology' },
  { name: 'Observation & Inquiry', level: 96, category: 'Science' },
  { name: 'Scientific Communication', level: 83, category: 'Science' },
  { name: 'Research Skills', level: 75, category: 'Science' },
  { name: 'Scientific Writing', level: 85, category: 'Science' },
  { name: 'Problem Solving', level: 80, category: 'Science' },
  { name: 'Logical Reasoning & Deduction', level: 88, category: 'Mathematics' },
  { name: 'Numerical & Computational Skills', level: 85, category: 'Mathematics' },
  { name: 'Data Interpretation', level: 72, category: 'Mathematics' },
  { name: 'Problem-Solving Skills', level: 83, category: 'Mathematics' },
  { name: 'Design & Prototyping', level: 80, category: 'Engineering' },
  { name: 'Mechanical/Structural Analysis', level: 85, category: 'Engineering' },
  { name: 'Iterative Thinking', level: 78, category: 'Engineering' },
  { name: 'Systems Integration', level: 95, category: 'Engineering' },
  { name: 'Project Management', level: 70, category: 'Engineering' },
];

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  organisation: string;
  quote: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Dr. Sarah Tan',
    role: 'Science HOD',
    organisation: 'Raffles Institution',
    quote: 'An exceptionally driven student who combines rigorous scientific methodology with creative problem-solving. Their water quality research demonstrated maturity well beyond their years.',
    initials: 'ST',
  },
  {
    id: 2,
    name: 'Mr. David Lim',
    role: 'Robotics Club Advisor',
    organisation: 'Singapore Robotics Society',
    quote: 'One of the most talented young engineers I have mentored. Their ability to debug complex systems and iterate on designs is remarkable for a student at this level.',
    initials: 'DL',
  },
  {
    id: 3,
    name: 'Prof. Chen Wei',
    role: 'Research Mentor',
    organisation: 'NUS Department of Chemistry',
    quote: 'I was impressed by their initiative in reaching out for collaboration on the microplastics research. They showed genuine intellectual curiosity and excellent laboratory skills.',
    initials: 'CW',
  },
  {
    id: 4,
    name: 'Ms. Priya Sharma',
    role: 'Mathematics Teacher',
    organisation: 'School of Science & Technology',
    quote: 'A natural mathematician who sees beauty in numbers. Their exploration of cryptography through number theory was one of the best student projects I have seen in 15 years of teaching.',
    initials: 'PS',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Skills', href: '#skills' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];
