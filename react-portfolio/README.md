# React Portfolio

A modern, responsive personal portfolio website built with React, Vite, and Tailwind CSS. This portfolio showcases projects, skills, and provides a contact form for potential opportunities.

## ✨ Features

- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Scrolling** - Seamless navigation between sections
- **Interactive UI** - Hover effects and transitions on project cards
- **Dither Project Cards** - Project pictures start as a black-and-white dot print and turn into colour on hover or focus
- **Modern Tech Stack** - React 19, Vite 7, Tailwind CSS 4
- **Performance Optimized** - React Compiler enabled for enhanced performance

## 📋 Sections

| Section | Description |
|---------|-------------|
| **Home** | Hero section with welcome message and call-to-action |
| **About** | Personal bio and skill showcase (technical & soft skills) |
| **Projects** | Grid display of portfolio projects with live links |
| **Contact** | Contact form and social media links (GitHub, LinkedIn) |

## 🛠️ Tech Stack

### Core Dependencies
- **React** ^19.1.1 - UI library
- **React DOM** ^19.1.1 - DOM rendering
- **Tailwind CSS** ^4.1.14 - Utility-first CSS framework
- **@tailwindcss/vite** ^4.1.14 - Vite integration for Tailwind

### Development Dependencies
- **Vite** ^7.1.7 - Build tool and dev server
- **@vitejs/plugin-react** ^5.0.4 - React plugin for Vite
- **babel-plugin-react-compiler** ^19.1.0-rc.3 - React Compiler for optimizations
- **ESLint** ^9.36.0 - Code linting
- **@types/react** ^19.1.16 - React TypeScript types
- **@types/react-dom** ^19.1.9 - React DOM TypeScript types

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/taylin1/React-Portfolio.git

# Navigate to project directory
cd react-portfolio

# Install dependencies
npm install
```

### Development

```bash
# Start development server with hot module replacement
npm run dev

# The app will be available at http://localhost:5173
```

### Build

```bash
# Create production build
npm run build

# Output will be in the `dist/` directory
```

### Preview

```bash
# Preview production build locally
npm run preview
```

### Linting

```bash
# Run ESLint to check for code issues
npm run lint
```

## 📁 Project Structure

```
react-portfolio/
├── index.html              # HTML entry point
├── package.json           # Project dependencies and scripts
├── vite.config.js         # Vite configuration
├── eslint.config.js       # ESLint configuration
├── src/
│   ├── main.jsx           # React entry point
│   ├── App.jsx            # Main application component
│   ├── App.css            # Global app styles
│   ├── index.css          # Tailwind CSS imports
│   ├── assets/
│   │   ├── PortfolioWeb.png
│   │   ├── AboutMeWeb.jpg
│   │   └── ProjectPic.jpeg
│   └── components/
│       ├── NavBar.jsx     # Navigation bar component
│       ├── HeroPage.jsx   # Home/About section
│       ├── ProjectPage.jsx# Projects grid component
│       ├── DitherCard.jsx # Hover-to-colour project card
│       ├── dither-card-utils/
│       │   ├── dither.js       # Dot pattern math (Atkinson dither, brightness)
│       │   ├── studies.js      # Fallback art when a card has no image
│       │   └── dither-card.css # Card styles and transitions
│       ├── ContactPage.jsx# Contact form component
│       └── Footer.jsx     # Footer component
└── dist/                  # Production build output
```

## 🎨 Components

### NavBar
Fixed navigation bar with links to all sections. Features:
- Responsive layout (mobile-friendly)
- Gradient accent on brand name
- Hover effects on navigation links

### HeroPage
Combines the hero section and about section:
- Eye-catching headline with gradient text
- Profile image display
- About Me bio section
- Skills showcase (HTML, TailwindCSS, React, JavaScript, Node.js/Express)
- Soft skills (Problem Solving, Time Management, Adaptable)

### ProjectPage
Displays projects in a responsive grid:
- 6 projects displayed as `DitherCard` cards
- Each card shows a title, a short meta line, a year and the project picture
- Hover or focus turns the picture from a coarse dot print into full colour
- Clicking a card opens the live deployment in a new tab

### DitherCard
Shows one project as a card that changes on hover or focus. It takes these props:

| Prop | Use |
|------|-----|
| `title` | Project name |
| `meta` | Short line under the title. It types itself in while the card is active |
| `year` | Small year label next to the title |
| `href` | Link that opens when you click the card |
| `image` | Picture URL (your project image) |
| `seed` | Number for the fallback art. Used only when `image` is missing |
| `theme` | `"paper"` (default) or `"night"` |
| `motion` | `"full"` (default) or `"reduced"` |
| `cta` | Text on the bottom link line (default `"View project"`) |

## 🖼️ How the Dither Card Works

The effect has four parts that work together:

1. **ProjectPage.jsx** holds the project list and renders one `DitherCard` for each project inside the grid. It passes `title`, `meta`, `year`, `href` and `image`.
2. **DitherCard.jsx** owns the card. It loads the picture once and makes 5 small black-and-white "prints", one for each dot size (`6, 4, 3, 2, 1` pixels). It also makes one full-colour copy.
3. **dither.js** does the picture math. `grayOf()` turns the picture into brightness values. `dither()` turns those values into a 0/1 dot pattern with the Atkinson method (dark pixels become ink dots, light pixels become paper).
4. **dither-card.css** styles the card and the smooth fade of the colour picture. The `data-on` attribute on the card shows when the card is active.

When you hover, focus or tab onto a card:

1. `on` becomes `true`.
2. A timer steps through the 5 prints, from coarse dots to fine dots. The label in the corner shows `1-BIT · 6PX` down to `1-BIT · 1PX`.
3. After the last step, the colour picture fades in over the print and the label says `COLOUR`.
4. The `meta` line types itself in, one letter at a time.

When the pointer leaves or focus is lost, the card steps back to the coarse print.

If the browser asks for reduced motion, the card skips the stepping and shows the colour picture right away.

`studies.js` is not used for your current cards because every project has an image. It only runs when `image` is empty, and paints a generated picture from `seed`.

The card is adapted from [Dither Card by ham7a311](https://21st.dev/@ham7a311/components/dither-card) on 21st.dev (MIT License).

### ContactPage
Contact form and social links:
- Name, Email, and Message fields
- GitHub and LinkedIn social icons
- Links open in new tabs

### Footer
Simple footer with copyright year (dynamic) and note about the site being front-end only.

## 🌐 Live Demo

The portfolio is deployed and can be viewed at: [https://eclectic-boba-20376a.netlify.app/](https://eclectic-boba-20376a.netlify.app/)

## 🔗 Connect

- **GitHub**: [taylin1/React-Portfolio](https://github.com/taylin1/React-Portfolio)
- **LinkedIn**: [Taylin Damonze](https://www.linkedin.com/in/taylin-damonze-298629234/)

## ⚙️ Configuration

### Vite Config
The `vite.config.js` includes:
- React plugin for JSX transformation
- Tailwind CSS plugin for utility classes

### ESLint Config
The `eslint.config.js` includes:
- Recommended ESLint rules
- React Hooks plugin
- React Refresh plugin for Vite

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

This is a personal portfolio project. Feel free to explore the code and use it as inspiration for your own portfolio!

## 📄 License

This project is private and intended for personal use.

The Dither Card component and its helper files in `src/components/dither-card-utils/` are adapted from work by ham7a311 and used under the MIT License.
