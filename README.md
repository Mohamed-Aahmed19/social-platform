# General React Starter Template

This repository is a **general starter template** for React projects. It comes with a **pre-configured folder structure** and essential libraries to get started quickly.  

### Features
- Clean and organized `src` structure:
  - `components/`
  - `hooks/`
  - `pages/`
  - `routes/`
  - `store/` (basic setup with Zustand and Redux included)
  - `App.jsx`, `main.jsx`, `index.css`
- `public/assets/` ready for images, icons, and fonts
- Essential dependencies included:
  - React & React DOM
  - React Router DOM
  - TailwindCSS
  - Axios
  - React Query
  - UUID
  - FontAwesome
- Dev dependencies for linting and building:
  - ESLint & plugins
  - Vite

### Notes
- **Testing libraries** are not included. You can add them as needed per project.
- `node_modules` is not included; run `npm install` after cloning to install all dependencies.
- Both **Zustand** and **Redux** are included for client state management.  

#### Switching Between Zustand and Redux
- If you want to **use only Redux**:
  1. Remove Zustand from your `package.json`:
     ```bash
     npm uninstall zustand
     ```
     
- If you want to **use only Zustand**:
  1. Remove Redux from your `package.json`:
     ```bash
     npm uninstall @reduxjs/toolkit react-redux
     ```

### How to Use
1. Clone this repository:  
   ```bash
   git clone <repo-url>

2. Navigate into the project folder:
   ```bash
    cd <project-folder>

4. Install dependencies:
   ```bash
    npm install

5. Start the development server:
   ```bash
     npm run dev
