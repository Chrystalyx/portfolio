export const GITHUB_USERNAME = 'Chrystalyx';

export const SELECTED_REPOS = [
  {
    name: 'MyOwnRecipes',
    category: 'Mobile',
    tagline: 'Recipe generator from ingredients already in your kitchen.',
    customDesc:
      'A Flutter mobile app that turns leftover ingredients into structured, step-by-step recipe ideas.',
    demoLink: null,
    image: '/projects/myownrecipes.jpeg',
    customTechs: ['Dart', 'Flutter', 'Swift', 'C++'],
  },
  {
    name: 'SELAM',
    category: 'Web',
    tagline: 'Interactive card game for deeper conversations.',
    customDesc:
      'A web-based card game built to spark meaningful dialogue and help people connect beyond small talk.',
    demoLink: null,
    image: '/projects/selam.png',
    customTechs: ['JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    name: 'GlucoScan-AI',
    category: 'Mobile',
    tagline: 'Food intake tracker built with diabetes awareness in mind.',
    customDesc:
      'A Flutter mobile application that helps users scan meals and keep track of daily nutrition and sugar intake.',
    demoLink: null,
    image: '/projects/glucoscan-ai.jpeg',
    customTechs: ['Dart', 'Flutter', 'TensorFlow Lite', 'Swift'],
  },
  {
    name: 'LOFO',
    category: 'Mobile',
    tagline: 'Campus lost-and-found reporting made fast.',
    customDesc:
      'A Flutter and Firebase mobile app that streamlines reporting, searching, and recovering lost items on campus.',
    demoLink: null,
    image: '/projects/lofo.png',
    customTechs: ['Dart', 'Flutter', 'Firebase'],
  },
  {
    name: 'RemindYourSubs',
    category: 'Web',
    tagline: 'Full-stack recurring subscription and expense tracker.',
    customDesc:
      'Helps users monitor monthly subscriptions, visualize recurring costs, and stay ahead of upcoming billing dates.',
    demoLink: null,
    image: '/projects/remindyoursubs.png',
    customTechs: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'MySQL', 'REST API'],
  },
  {
    name: 'Werewolf',
    category: 'Game',
    tagline: 'Real-time multiplayer social deduction game.',
    customDesc:
      'A real-time implementation of the classic Werewolf party game with Node.js backend orchestration and Flutter client.',
    demoLink: null,
    image: '/projects/werewolf.png',
    customTechs: ['JavaScript', 'Node.js', 'Express', 'Dart', 'Flutter'],
  },
  {
    name: 'Rakit',
    category: 'Web',
    tagline: 'Custom furniture service platform for urban homes.',
    customDesc:
      'Connects urban customers with personalized furniture makers through a full-stack Laravel and React workflow.',
    demoLink: null,
    image: '/projects/rakit.jpeg',
    customTechs: ['JavaScript', 'React', 'Tailwind CSS', 'PHP', 'Laravel', 'MySQL'],
  },
  {
    name: 'SentraLokal',
    category: 'Web',
    tagline: 'Digital storefront showcasing local MSMEs (UMKM).',
    customDesc:
      'A web platform designed to elevate local small businesses and make their products easier to discover.',
    demoLink: null,
    image: '/projects/sentralokal.png',
    customTechs: ['JavaScript', 'React'],
  },
  {
    name: 'kgnexus',
    category: 'Web',
    tagline: 'Lightweight game storefront built on PHP and MySQL.',
    customDesc:
      'A straightforward web game store handling catalog browsing and backend storage with PHP and MySQL.',
    demoLink: null,
    image: '/projects/kgnexus.jpeg',
    customTechs: ['PHP', 'HTML', 'CSS', 'MySQL'],
  },
  {
    name: 'scholar-hunt',
    category: 'Web',
    tagline: 'Scholarship discovery portal for university students.',
    customDesc:
      'A web platform connecting students with curated scholarship opportunities using Laravel, React, and MySQL.',
    demoLink: null,
    image: '/projects/scholar-hunt.jpg',
    customTechs: ['JavaScript', 'React', 'PHP', 'Laravel', 'Tailwind CSS', 'MySQL'],
  },
  {
    name: 'calocare',
    category: 'Mobile',
    tagline: 'Daily calorie and habit tracker on Android.',
    customDesc:
      'A native Kotlin mobile app backed by Firebase to help users track daily calorie intake and health routines.',
    demoLink: null,
    image: '/projects/calocare.png',
    customTechs: ['Kotlin', 'Firebase'],
  },
  {
    name: 'ace-achiever',
    category: 'Desktop',
    tagline: 'Academic productivity desktop app for students.',
    customDesc:
      'A Java and MySQL desktop application that helps university students plan coursework and track deadlines.',
    demoLink: null,
    image: '/projects/ace-achiever.jpg',
    customTechs: ['Java', 'MySQL'],
  },
];

export const getFallbackProjects = () =>
  SELECTED_REPOS.map((repo) => ({
    title: repo.name,
    category: repo.category,
    tagline: repo.tagline,
    desc: repo.customDesc,
    languages: repo.customTechs,
    repo: `https://github.com/${GITHUB_USERNAME}/${repo.name}`,
    link: repo.demoLink,
    image: repo.image,
  }));
