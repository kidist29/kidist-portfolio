import smsPreview from '../assets/projects/sms-preview.jpg';
import restaurantPreview from '../assets/projects/restaurant-preview.jpg';
import ucsirsPreview from '../assets/projects/ucsirs-preview.jpg';

export const PROJECTS = [
  {
    id: 'student-management-system',
    name: 'Student Management System',
    type: 'Full-Stack Web Application',
    status: 'LIVE PROJECT',
    isLive: true,
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A full-stack web-based Student Management System designed to organize and manage student information, enrollment details, teaching staff, departments, courses, and academic records through a structured PHP and MySQL backend.',
    liveUrl: 'https://kidistsms.ifree.page/student-management-system',
    githubUrl: 'https://github.com/kidist29/student-management-system',
    githubLabel: 'GitHub Repository',
    previewImage: smsPreview,
  },
  {
    id: 'restaurant-food-ordering',
    name: 'Restaurant & Food Ordering System',
    type: 'Full-Stack Web Application',
    status: 'LIVE PROJECT',
    isLive: true,
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A full-stack online restaurant and food ordering web application built to support browsing menu items, placing food orders, and managing restaurant order workflows with PHP and MySQL.',
    liveUrl: 'https://kidistrestaurant.ifree.page',
    githubUrl: 'https://github.com/kidist29/restaurant-food-ordering',
    githubLabel: 'GitHub Repository',
    previewImage: restaurantPreview,
  },
  {
    id: 'ucsirs',
    name: 'University Campus Safety and Incident Reporting System',
    shortName: 'UCSIRS',
    type: 'Academic Software Project',
    status: 'Academic Project',
    isLive: false,
    technologies: ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'An academic campus safety and incident reporting system developed with Java and Spring Boot. The system is designed to support incident submission, role-based access, assignment, and status tracking for campus reports.',
    liveUrl: null,
    githubUrl: null,
    previewImage: ucsirsPreview,
  },
];
