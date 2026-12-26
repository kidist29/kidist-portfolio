import ucsirsPreview from '../assets/projects/ucsirs-preview.jpg';
import smsPreview from '../assets/projects/sms-preview.png';
import restaurantPreview from '../assets/projects/restaurant-preview.jpg';


export const PROJECTS = [
  {
    id: 'ucsirs',
    name: 'University Campus Safety and Incident Reporting System',
    shortName: 'UCSIRS',
    type: 'Academic Software Project',
    status: 'LIVE PROJECT',
    isLive: true,
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A completed university campus safety and incident reporting system built with Java, Spring Boot, PostgreSQL, HTML, CSS, and JavaScript to support structured campus incident reporting and live progress tracking.',
    liveUrl: 'https://reporting-bk61.onrender.com/',
    githubUrl: 'https://github.com/kass21tes162-glitch/reporting.git',
    previewImage: ucsirsPreview,
  },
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
    githubUrl: 'https://github.com/kidist29',
    githubLabel: 'GitHub Profile',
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
 
];

