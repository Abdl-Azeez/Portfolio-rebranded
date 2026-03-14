import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'weather-monitoring',
    title: 'Weather Monitoring App',
    year: 2023,
    description:
      'A real-time weather monitoring application that displays current conditions, hourly forecasts, and 7-day outlooks for any city worldwide. Features dynamic backgrounds that change based on weather conditions.',
    techStack: ['React.js', 'TypeScript', 'OpenWeather API', 'Tailwind CSS', 'Axios'],
    githubUrl: 'https://github.com/azeezadediran/weather-monitoring-app',
    liveUrl: '',
    imageUrl: '',
  },
  {
    id: 'pdf-handler',
    title: 'PDF Handler',
    year: 2023,
    description:
      'A web-based PDF utility that allows users to merge, split, compress, and convert PDF files directly in the browser. Built with a focus on privacy — all processing happens client-side.',
    techStack: ['React.js', 'JavaScript', 'PDF-lib', 'Bootstrap', 'Node.js'],
    githubUrl: 'https://github.com/azeezadediran/pdf-handler',
    liveUrl: '',
    imageUrl: '',
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    year: 2022,
    description:
      'A full-stack HR management platform that handles employee records, department management, payroll summaries, and performance reviews. Features role-based access for HR managers and employees.',
    techStack: ['React.js', 'Redux', 'Node.js', 'Express', 'PostgreSQL', 'SCSS'],
    githubUrl: 'https://github.com/azeezadediran/employee-management-system',
    liveUrl: '',
    imageUrl: '',
  },
  {
    id: 'leave-management',
    title: 'Leave Management System',
    year: 2022,
    description:
      'An internal tool for tracking employee leave requests, approvals, and leave balances. Managers can approve or reject requests with automated email notifications, and employees can view their leave history.',
    techStack: ['React.js', 'TypeScript', 'PHP', 'Laravel', 'MySQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/azeezadediran/leave-management-system',
    liveUrl: '',
    imageUrl: '',
  },
  {
    id: 'iq-test-game',
    title: 'IQ-Test Game',
    year: 2021,
    description:
      'An interactive IQ-style quiz game featuring timed questions across logical reasoning, pattern recognition, and numerical sequences. Scores are computed and categorised at the end of each session.',
    techStack: ['React.js', 'JavaScript', 'CSS3', 'LocalStorage'],
    githubUrl: 'https://github.com/azeezadediran/iq-test-game',
    liveUrl: '',
    imageUrl: '',
  },
  {
    id: 'calculator-tkinter',
    title: 'Calculator with Tkinter',
    year: 2020,
    description:
      'A desktop calculator application built with Python and Tkinter. Supports standard arithmetic operations, keyboard input, and a clean dark-themed GUI with history tracking.',
    techStack: ['Python', 'Tkinter'],
    githubUrl: 'https://github.com/azeezadediran/calculator-tkinter',
    liveUrl: '',
    imageUrl: '',
  },
]
