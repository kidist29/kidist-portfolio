# Kidist Tilahun — Full-Stack Developer Portfolio

Personal portfolio for Kidist Tilahun, a fourth-year Computer Engineering student at Bahir Dar University. Built with React, Vite, CSS, and Lucide React.

## Features

- Responsive layout with desktop navigation and a mobile menu.
- Premium midnight-navy dark theme by default, with a persistent light/dark theme switcher. The selected theme is saved in browser local storage.
- Profile, education, technical skills, selected projects, CV, and contact sections.
- Live embedded previews for deployed projects when the hosting provider permits iframe embedding. Each live project also has a direct link to open it in a new tab.
- Academic project presentation for UCSIRS.
- CV PDF available at `public/documents/Kidist_Tilahun_CV.pdf`.

## Featured Projects

- **Student Management System** — PHP, MySQL, HTML, CSS, and JavaScript. [Live website](https://kidistsms.ifree.page/student-management-system) · [GitHub repository](https://github.com/kidist29/student-management-system)
- **Restaurant & Food Ordering System** — PHP, MySQL, HTML, CSS, and JavaScript. [Live website](https://kidistrestaurant.ifree.page) · [GitHub repository](https://github.com/kidist29/restaurant-food-ordering)
- **University Campus Safety and Incident Reporting System (UCSIRS)** — academic project using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript.

## Theme and Color System

- **Default dark theme:** midnight navy surfaces with refined blue, violet, and teal accents.
- **Light theme:** clean off-white surfaces with indigo and teal accents.
- Use the theme toggle in the navigation bar to switch modes. Your choice is remembered by the browser.

## Run Locally

1. Install Node.js (LTS).
2. Open this project folder in a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Create and verify a production build:
   ```bash
   npm run build
   ```

## Update Profile Details

Edit `src/data/profile.js` to update contact information, profile text, CV filename, or add a real LinkedIn URL. Do not add a LinkedIn link until the profile exists and the URL is confirmed.
