export const portfolioData = {
  profile: {
    name: 'Sara Wagh',
    firstName: 'SARA',
    role: 'AI & Full-Stack Developer · Computer Engineering',
    location: 'Mumbai, India',
    timezone: 'Asia/Kolkata',
    email: 'sarawagh9@gmail.com',
    tagline:
      'Computer engineering student building real-time web products, developer tools, and applied AI systems in Mumbai, India.',
    statement:
      'I take things apart to see how they work, then build something people can use.',
    statementSub:
      'So far that means Clario, a live learning platform I co-founded, plus a reading app, an AI file organizer and a virtual pet that grows with your GitHub commits.',
    availability:
      'Open to software engineering roles and collaborating on interesting ideas and challenges. Based in Mumbai, India.',
    footerNote: '© 2026 Sara Wagh · AI & Full-Stack Developer · Mumbai, India.',
  },

  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Milestones', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  stats: [
    { value: 'Top 5', label: 'Out of 1,495 teams at FixForward 2026' },
    { value: '04', label: 'Shipped flagship & open-source products' },
    { value: 'RTIH 3.0', label: 'Ratan Tata Innovation Hub incubation' },
    { value: '20+', label: 'Technologies across full-stack & AI' },
  ],

  projects: [
    {
      id: '01',
      title: 'CLARIO',
      subtitle: 'Live 1:1 sessions with skilled mentors.',
      description:
        'The learning platform I co-founded, now part of RTIH Future Founders 3.0.',
      stat: { value: 'Top 5', label: 'of 1,495 teams at FixForward 2026' },
      tags: ['React', 'Node.js', 'WebSockets', 'AI', 'Tailwind CSS'],
      theme: 'cream',
      image: '/projects/clario.webp',
      imageAlt: 'Clario home page: Learn from real people in real time',
      link: 'https://clario-blond.vercel.app/',
      linkLabel: 'Launch live app',
    },
    {
      id: '02',
      title: 'MARGINALIA',
      subtitle: 'Classic literature, with quiet help in the margins.',
      description:
        'Twenty unabridged classics, free to read, even offline. Guided chapters come with plain-English notes.',
      stat: { value: '6.0s → 2.6s', label: 'main page load on a simulated slow phone' },
      tags: ['React', 'TypeScript', 'PWA', 'WebAssembly'],
      theme: 'rust',
      visual: 'reader',
      link: 'https://read-marginalia.vercel.app',
      linkLabel: 'Open the library',
      caseStudy: 'https://github.com/sarawagh27/marginalia/blob/main/docs/CASE_STUDY.md',
    },
    {
      id: '03',
      title: 'SMART AI FILE ORGANIZER',
      subtitle: 'Organized by content, not file name.',
      description:
        'Catches duplicates and can undo every move. A lighter offline model runs the live demo.',
      stat: { value: '55 / 56', label: 'test documents sorted correctly by the AI model' },
      tags: ['Python', 'Transformers', 'Streamlit', 'TF-IDF'],
      theme: 'dark',
      visual: 'sorter',
      link: 'https://smart-ai-file-organizer.streamlit.app/',
      linkLabel: 'Live demo',
      github: 'https://github.com/sarawagh27/smart-ai-file-organizer',
    },
    {
      id: '04',
      title: 'GITAGOTCHI',
      subtitle: 'GitHub activity → evolving virtual pet.',
      description:
        'It updates itself, with nothing to maintain.',
      stat: { value: 'Live', label: "that's my real pet, Nova, fed by my commits" },
      tags: ['TypeScript', 'GitHub Actions', 'Dynamic SVG'],
      theme: 'amber',
      imageFit: 'whole',
      image: 'https://gitagotchi.vercel.app/api?user=sarawagh27&tz=Asia/Kolkata',
      imageAlt: "Live Gitagotchi card for Sara's pet, Nova",
      link: 'https://gitagotchi.vercel.app/',
      linkLabel: 'Hatch your pet',
    },
  ],

  // Dates from the resume and GitHub, oldest first
  experience: [
    {
      date: 'Sep 2025',
      title: 'Started my B.Tech',
      text: 'Computer Engineering, University of Mumbai.',
      figure: '2029',
      figureLabel: 'graduating',
    },
    {
      date: 'Mar 2026',
      title: 'First Python tools',
      text: 'Built Axiom, a Discord bot, and the Smart AI File Organizer.',
      figure: '42',
      figureLabel: 'bot commands',
    },
    {
      date: 'May 2026',
      title: 'Top 5 at FixForward',
      text: 'Took Clario from idea to working product with a team of five.',
      figure: '1,495',
      figureLabel: 'teams entered',
    },
    {
      date: 'Oct 2026',
      title: 'Launched Gitagotchi',
      text: 'A GitHub pet that grows through 8 stages.',
      figure: '59',
      figureLabel: 'tests behind it',
    },
    {
      date: 'Dec 2026',
      title: 'Opened Marginalia',
      text: 'A quiet place to read the classics, built to work offline.',
      figure: '20',
      figureLabel: 'unabridged books',
    },
  ],

  skillsMarqueeRow1: [
    { label: 'REACT', outlined: true },
    { label: 'NEXT.JS', outlined: false },
    { label: 'TYPESCRIPT', outlined: false },
    { label: 'PYTHON', outlined: true },
    { label: 'NODE.JS', outlined: false },
  ],

  skillsMarqueeRow2: [
    { label: 'TAILWIND CSS', outlined: false },
    { label: 'WEBSOCKETS', outlined: false },
    { label: 'STREAMLIT', outlined: true },
    { label: 'POSTGRESQL', outlined: false },
    { label: 'GITHUB ACTIONS', outlined: true },
  ],

  skillCategories: [
    {
      id: 'interface',
      title: 'INTERFACE',
      count: '01 / 04',
      summary:
        'Building responsive interfaces with React, Next.js, TypeScript, and Tailwind.',
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      id: 'systems',
      title: 'SYSTEMS',
      count: '02 / 04',
      summary: 'Backend logic, APIs, real-time features, and data.',
      items: ['Node.js', 'Express', 'tRPC', 'REST APIs', 'Socket.io', 'WebRTC', 'asyncio', 'discord.py', 'PostgreSQL', 'Prisma', 'SQLite', 'Firebase'],
    },
    {
      id: 'automation',
      title: 'AUTOMATION',
      count: '03 / 04',
      summary: 'Automating repetitive workflows, testing, and developer tasks.',
      items: ['GitHub Actions', 'pytest', 'Vitest', 'Python', 'Git'],
    },
    {
      id: 'delivery',
      title: 'DELIVERY',
      count: '04 / 04',
      summary: 'Git, CI, deployment, and the tools that ship products.',
      items: ['Git', 'GitHub Actions', 'Vercel', 'Streamlit'],
    },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/sarawagh27', external: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sarawagh/', external: true },
    {
      label: 'Resume (PDF)',
      href: '/resume/Sara_Wagh_Resume.pdf',
      external: true,
    },
  ],
};
