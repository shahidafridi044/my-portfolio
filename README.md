# Professional Portfolio Website

A modern, minimal, and dark-themed portfolio website built with React, Vite, and Tailwind CSS.
Features glassmorphism design, smooth animations, and a JSON-based content management system.

## Features

- **Modern Stack**: React (Vite) + Tailwind CSS + Framer Motion.
- **Glassmorphism UI**: Premium dark aesthetic with glass cards and subtle gradients.
- **Fully Responsive**: Optimized for all devices.
- **JSON Content**: Edit `src/data/portfolio.json` to update content without touching code.
- **Sections**: Hero, Skills, Projects, Experience, About, Contact.
- **SEO Optimized**: Uses `react-helmet-async` for meta tags.

## Tech Stack

- **Framework**: React 18+ (Vite)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons (FontAwesome, Simple Icons)
- **SEO**: React Helmet Async

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1.  Clone the repository (if applicable) or navigate to the project folder:
    ```bash
    cd portfolio-ag
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Building for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist/` directory, ready to be deployed.

## Deployment

### Vercel (Recommended)

1.  Install Vercel CLI: `npm i -g vercel`
2.  Run `vercel` in the project root.
3.  Follow the prompts. Vercel automatically detects Vite projects.

### Netlify

1.  Drag and drop the `dist/` folder to Netlify Drop.
2.  Or connect your GitHub repository and set the build command to `npm run build` and publish directory to `dist`.

## Customization

### Editing Content

All website content is stored in `src/data/portfolio.json`. You can modify:
- Personal Info (Name, Bio, Tagline)
- Contact Details & Social Links
- Skills (Categories and Items)
- Projects (Titles, Summaries, Tech Stacks, Links)
- Education & Internship History
- About Me text & Goals

**Adding a New Project:**
Add a new object to the `projects` array in `portfolio.json`:

```json
{
  "id": 2,
  "title": "New Project",
  "summary": "Short description...",
  ...
}
```

### Changing Colors

To change the accent colors, edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#60a5fa', // Change this hex code
      secondary: '#a78bfa', // Change this hex code
      background: '#0b0f17', // Background color
    }
  }
}
```

## License

MIT License. Free to use for personal portfolios.
