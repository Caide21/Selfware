import tokens from '@/components/Themes/PrismPaper/tokens';

// Public portfolio content only. Operational data stays inside Selfware.
export const PORTAL_PATHS = [
  {
    id: 'waitering', number: '01', title: 'Waitering', href: '/experience/waitering',
    subtitle: 'Service & hospitality', summary: 'Good service starts with paying attention.',
    accent: tokens.colors.coral,
    introduction: 'Working on the restaurant floor taught me to listen carefully, communicate clearly and keep moving when the pressure rises.',
    skills: [
      ['Guest experience', 'Welcoming guests, understanding what they need and following through from arrival to the end of their visit.'],
      ['Communication', 'Keeping guests, the kitchen, the bar and fellow waiters informed so service stays coordinated.'],
      ['Upselling with purpose', 'Learning the menu and suggesting additions that suit the guest, while working towards sales and loyalty goals.'],
      ['Composure & teamwork', 'Prioritising during busy services, supporting other sections and taking responsibility when something goes wrong.'],
    ],
    example: ['On the floor at Bossa Somerset West', 'From taking orders to resolving a service problem, the work is about noticing what needs attention and doing something useful about it.'],
  },
  {
    id: 'management', number: '02', title: 'Management', href: '/experience/management',
    subtitle: 'People & operations', summary: 'Leadership. Structure. Accountability.',
    accent: tokens.colors.violet,
    introduction: 'My management experience at Bossa Somerset West connects people and daily operations: helping the team deliver good service, making responsibilities clear and keeping the details under control.',
    skills: [
      ['Team leadership', 'Communicating expectations, supporting waiters and coordinating the front of house during service.'],
      ['Rosters & floor planning', 'Organising shifts and bay allocations around coverage, fairness and performance.'],
      ['Cash-ups & accountability', 'Reviewing cash-ups, following up discrepancies and keeping a clear record of what needs attention.'],
      ['Operational systems', 'Working with stock counts, supplier orders, duty sheets and loyalty tracking to make repeatable work easier to manage.'],
    ],
    example: ['Making the next shift easier', 'Structured bay sheets bring floor assignments, duties and loyalty performance together. They are a practical example of using a simple system to give a team clearer direction.'],
  },
  {
    id: 'programming', number: '03', title: 'Programming', href: '/projects',
    subtitle: 'Code & experiments', summary: 'Turning real friction into working software.',
    accent: tokens.colors.mint,
    introduction: 'I learn by building. My focus is on useful interfaces, personal tools and understanding how the pieces of an application fit together, with AI as part of my development workflow.',
    skills: [
      ['Web interfaces', 'Building and iterating on pages and reusable components with React, Next.js and CSS.'],
      ['Application structure', 'Connecting routes, shared layouts, state and interaction patterns into one coherent experience.'],
      ['Data-backed tools', 'Working with Supabase authentication, database-backed features and practical personal workflows.'],
      ['Iteration & problem-solving', 'Using GitHub and AI-assisted development to investigate problems, try ideas and improve the result.'],
    ],
    example: ['Selfware — the project behind this website', 'An ongoing personal project exploring quests, notes, reflections and the systems that help me learn and organise my life.'],
  },
  {
    id: 'about', number: '04', title: 'More About Caide', href: '/about',
    subtitle: 'The person behind the paths', summary: 'Curiosity, learning and remembering to enjoy.',
    accent: tokens.colors.violet,
    introduction: 'I am Caide: a technology enthusiast, a builder and someone who enjoys understanding how people and systems work. My experiences in hospitality and management shape the way I approach software, too.',
    skills: [
      ['Technology & AI', 'Exploring what new tools make possible, then testing those ideas through personal projects.'],
      ['Games & learning', 'Taking inspiration from games: clear goals, visible progress and the feeling of discovering something new.'],
      ['Personal development', 'Practising accountability, learning from experience and building habits that leave room to enjoy life.'],
      ['Selfware', 'My personal experiment in making learning, reflection and everyday systems more tangible. It is a work in progress, not a product pitch.'],
    ],
    example: ['Remember to enjoy', 'I want to build useful things, keep learning and participate fully in life. Selfware is one way I explore that.'],
  },
];

export const DEFAULT_PORTAL = 1;
export const PORTAL_SELECTION_KEY = 'caide.portal.selection';
export const PORTAL_VIEW_KEY = 'caide.portal.simple';
