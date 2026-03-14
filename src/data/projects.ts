import type { Project } from '@/types'

export const projects: Project[] = [
  // ── 2025 ──────────────────────────────────────────────────────────────────
  {
    id: 'if-chamber',
    title: 'IF Chamber',
    year: 2025,
    description:
      'A full-stack Next.js platform for an Islamic finance chamber. Features a public-facing site with articles and events, a protected admin dashboard with full CRUD, authentication, and database-backed API routes.',
    techStack: ['Next.js', 'React.js', 'JavaScript', 'Tailwind CSS', 'MongoDB', 'REST APIs'],
    githubUrl: 'https://github.com/Abdl-Azeez/if-chamber',
    liveUrl: 'https://if-chamber.vercel.app',
  },
  {
    id: 'farid-capital',
    title: 'Farid Capital',
    year: 2025,
    description:
      'A modern SPA for a Shariah-compliant investment and financial advisory firm. Built with React and Vite — features a hero slider, services showcase, insights grid, and responsive layout.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Swiper.js', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/farid-capital',
    liveUrl: 'https://farid-capital.vercel.app',
  },
  {
    id: 'ifchamber-comingsoon',
    title: 'IF Chamber — Coming Soon',
    year: 2025,
    description:
      'Animated React coming-soon holding page for IF Chamber, deployed while the main platform was under development. Features a countdown timer and email signup.',
    techStack: ['React.js', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/ifchmaber_comingsoon',
    liveUrl: 'https://if-chamber.vercel.app',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio v1',
    year: 2025,
    description:
      'First iteration of my personal portfolio website. A clean, responsive multi-section site showcasing my projects, skills, and experience — built with pure HTML and CSS.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/Portfolio',
  },
  // ── 2024 ──────────────────────────────────────────────────────────────────
  {
    id: 'password-game',
    title: 'Password Game',
    year: 2024,
    description:
      'An interactive browser game that challenges you to create a password satisfying increasingly absurd and creative rules — inspired by Neal Agarwal\'s viral game. Built with React and TypeScript.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Abdl-Azeez/Password-Game',
    liveUrl: 'https://imas-password-game.vercel.app',
  },
  {
    id: 'ayatt-admin-ui',
    title: 'Ayatt Admin Dashboard',
    year: 2024,
    description:
      'A feature-rich admin dashboard with data tables, interactive charts, user management, and light/dark mode. Implements Redux Saga for async state management and protected routes with role-based access.',
    techStack: ['React.js', 'Material UI', 'Redux Saga', 'JavaScript', 'Recharts'],
    githubUrl: 'https://github.com/Abdl-Azeez/ayatt-admin-ui',
    liveUrl: 'https://ayatt-admin-ui-s5zn.vercel.app',
  },
  {
    id: 'top-git-repo',
    title: 'Top GitHub Repos Viewer',
    year: 2024,
    description:
      'A React app that lists the most-starred public GitHub repositories. Features infinite scroll, real-time star counts via the GitHub REST API, and a clean SCSS-styled card layout.',
    techStack: ['React.js', 'Axios', 'SCSS', 'GitHub API', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/top-git-repo',
  },
  // ── 2023 ──────────────────────────────────────────────────────────────────
  {
    id: 'idrt-admin-ui',
    title: 'IDRT Admin Dashboard',
    year: 2023,
    description:
      'Admin dashboard for IDRT featuring multi-role access control, data tables, and Redux Saga for asynchronous state management. Styled with SCSS for consistent theming across views.',
    techStack: ['React.js', 'Redux Saga', 'SCSS', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/idrtAdminUI',
  },
  {
    id: 'royal-treasure-admin',
    title: 'Royal Treasure Admin',
    year: 2023,
    description:
      'Admin dashboard for the Royal Treasure platform built with React and Redux Saga. Includes role-based routes, tables, charts, and a comprehensive SCSS design system.',
    techStack: ['React.js', 'Redux Saga', 'SCSS', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/Royal-Treasure-Admin',
  },
  {
    id: 'walnut-tasks',
    title: 'The Walnut Tasks',
    year: 2023,
    description:
      'A React task management app for organising and tracking to-dos. Supports adding, completing, and filtering tasks with a minimalist, distraction-free UI.',
    techStack: ['React.js', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/the-walnut-tasks',
  },
  {
    id: 'weather-monitoring',
    title: 'Weather Monitoring App',
    year: 2023,
    description:
      'A real-time weather app that fetches live conditions for any city via the OpenWeatherMap API. The background image changes dynamically to match the current weather of the searched location.',
    techStack: ['React.js', 'Axios', 'OpenWeatherMap API', 'React Bootstrap'],
    githubUrl: 'https://github.com/Abdl-Azeez/Weather-Monitoring-App',
  },
  {
    id: 'donation-system',
    title: 'Donation System',
    year: 2023,
    description:
      'A single-page donation platform landing page built with vanilla HTML, CSS, and JavaScript. Clean layout with a clear call-to-action and donor form.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/Donation-System',
  },
  {
    id: 'python-calculator',
    title: 'Python Calculator',
    year: 2023,
    description:
      'A desktop calculator application built with Python and Tkinter. Supports standard arithmetic operations with a clean GUI — a practical intro to Python GUI programming.',
    techStack: ['Python', 'Tkinter'],
    githubUrl: 'https://github.com/Abdl-Azeez/Python-Calculator',
  },
  {
    id: 'react-protected-routes',
    title: 'React Protected Routes',
    year: 2023,
    description:
      'A study fork demonstrating React Router protected routes with authentication context. Covers private routes, redirect-on-unauthorised access, and role-based component guards.',
    techStack: ['React.js', 'React Router', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/react_protected_routes',
    forked: true,
  },
  {
    id: 'react-admin-dashboard-3',
    title: 'React Admin Dashboard 3',
    year: 2023,
    description:
      'A fork of a comprehensive React admin dashboard featuring sales charts, customer tables, kanban boards, and theme customisation using Syncfusion components.',
    techStack: ['React.js', 'Syncfusion', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/React-Admin-Dashboard-3',
    forked: true,
  },
  {
    id: 'react-admin-dashboard-1',
    title: 'React Admin Dashboard 1',
    year: 2023,
    description:
      'A fork of the "Complete React Admin Dashboard" — a full-featured panel with charts, data tables, calendar, and Kanban views using Recharts and Material UI.',
    techStack: ['React.js', 'Material UI', 'Recharts', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/React-Admin-Dashboard-1',
    forked: true,
  },
  {
    id: 'decube-fe-iv-template',
    title: 'Frontend Interview Template',
    year: 2023,
    description:
      'A fork of a TypeScript + React frontend interview starter template. Provides a clean, pre-configured workspace for solving UI coding challenges during technical assessments.',
    techStack: ['React.js', 'TypeScript', 'Vite'],
    githubUrl: 'https://github.com/Abdl-Azeez/decube-fe-iv-template',
    forked: true,
  },
  // ── 2021 ──────────────────────────────────────────────────────────────────
  {
    id: 'iryde',
    title: 'Iryde',
    year: 2021,
    description:
      'A multi-page HTML/CSS website for a ride-hailing service. Includes pages for home, booking, riders, captains, and contact — all fully responsive and styled with plain CSS.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/Iryde',
  },
  // ── 2020 ──────────────────────────────────────────────────────────────────
  {
    id: 'pkush-landing',
    title: 'Pkush Landing Page',
    year: 2020,
    description:
      'A landing page design for a product or brand — showcasing layout, typography, and responsive design principles using vanilla HTML and CSS.',
    techStack: ['HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/Pkush-Landing-Page',
  },
  // ── 2019 ──────────────────────────────────────────────────────────────────
  {
    id: 'ems',
    title: 'Employee Management System',
    year: 2019,
    description:
      'An early full-stack employee management platform built with Meteor.js. Handles employee records, department org charts, and role assignments with a real-time reactive UI backed by MongoDB.',
    techStack: ['Meteor.js', 'JavaScript', 'MongoDB', 'Highcharts', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/EMS',
  },
  {
    id: 'iq-game',
    title: 'IQ Game',
    year: 2019,
    description:
      'A vanilla JavaScript IQ quiz game with timed questions, score tracking, and a results screen. Built entirely without frameworks — a pure HTML, CSS, and JS exercise.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/IQ-GAME',
  },
  {
    id: 'blockdentity',
    title: 'Blockdentity',
    year: 2019,
    description:
      'A blockchain-based identity verification concept project. Explores decentralised identity management using JavaScript with a simple front-end interface.',
    techStack: ['JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/blockdentity',
  },
  {
    id: 'tesla-clone',
    title: 'Tesla Homepage Clone',
    year: 2019,
    description:
      'A pixel-close clone of the Tesla.com homepage. Demonstrates CSS layout skills with full-bleed sections, smooth parallax scrolling, and a responsive navigation bar.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/TeslaHomeClone',
  },
  {
    id: 'lms',
    title: 'Leave Management System',
    year: 2019,
    description:
      'A PHP/MySQL web app for managing employee leave requests. Supports multiple leave types, line manager approvals, balance tracking, and a reporting dashboard.',
    techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/LMS',
  },
  {
    id: 'afriedu',
    title: 'AfriEdu',
    year: 2019,
    description:
      'A concept education platform for Africa — an HTML/CSS site showcasing courses, instructors, and a programme overview with a clean, mobile-friendly design.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/AfriEdu',
  },
  {
    id: 'intern-task',
    title: 'Intern Task',
    year: 2019,
    description:
      'A Python assignment completed during an internship. Demonstrates fundamental scripting, data manipulation, and problem-solving skills with Python.',
    techStack: ['Python'],
    githubUrl: 'https://github.com/Abdl-Azeez/_Intern_Task',
  },
  {
    id: 'bootstrap-project',
    title: 'Bootstrap Project',
    year: 2019,
    description:
      'A multi-section responsive website built exclusively with Bootstrap 4. Showcases mastery of the Bootstrap grid, components, utilities, and responsive breakpoints.',
    techStack: ['HTML5', 'Bootstrap', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/Bootstrap_Project',
  },
  {
    id: 'pms',
    title: 'Payslip Management System',
    year: 2019,
    description:
      'A web-based payslip management system for generating, storing, and distributing employee payslips with support for deductions, bonuses, and PDF export.',
    techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/PMS',
  },
  {
    id: 'dklms',
    title: 'DK Leave Management System',
    year: 2019,
    description:
      'A PHP leave management system for DK organisation. Handles leave applications, multi-role approvals, and balance calculations with a simple, functional UI.',
    techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/DKLMS',
  },
  {
    id: 'fyp',
    title: 'Final Year Project — LMS',
    year: 2019,
    description:
      'University final year project: a full PHP/MySQL leave management system with employee self-service, manager approvals, and HR admin controls — submitted for academic assessment.',
    techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/FYP',
  },
  {
    id: 'correll8',
    title: 'Correll8 Website',
    year: 2019,
    description:
      'The official website for Correll8. A clean, multi-section HTML/CSS website showcasing the brand, team, and services with smooth scroll and responsive design.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Abdl-Azeez/correll8',
  },
  {
    id: 'blockthenticate',
    title: 'Blockthenticate',
    year: 2019,
    description:
      'An early blockchain authentication concept — a static HTML/JavaScript prototype demonstrating how blockchain hashing could be applied to identity verification workflows.',
    techStack: ['HTML5', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/Abdl-Azeez/Blockthenticate',
  },
]

