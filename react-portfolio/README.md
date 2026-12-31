# React Portfolio

A modern, responsive personal portfolio website built with React, Vite, and Tailwind CSS. This portfolio showcases projects, skills, and provides a contact form for potential opportunities.

## ✨ Features

- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Scrolling** - Seamless navigation between sections
- **Scroll Globe Background** - A rotating earth globe that moves to each section as you scroll
- **Scroll Progress and Dot Navigation** - A top progress bar and side dots that jump to each section
- **Interactive UI** - Hover effects and transitions on project cards
- **Dither Project Cards** - Project pictures start as a black-and-white dot print and turn into colour on hover or focus
- **Live Contact Form** - Sends messages to the owner's email through Formspree with a POST request and a JSON response (no backend in this repo)
- **Case Study Page** - A separate HTML page with a full write-up of the Qhakaza project
- **Modern Tech Stack** - React 19, Vite 7, Tailwind CSS 4
- **Performance Optimized** - React Compiler enabled for enhanced performance

## 📋 Sections

| Section | Description |
|---------|-------------|
| **Home** | Hero section with a welcome message, two buttons and a preview image |
| **Quick Stats** | Three short numbers under the hero (projects, clients, commitment) |
| **Tech Marquee** | A scrolling row of tech names under the stats |
| **About** | Personal bio and skill showcase (technical & soft skills) |
| **Projects** | Grid display of portfolio projects with live links, plus the Qhakaza case study |
| **Contact** | Contact form (Formspree) and social media links (GitHub, LinkedIn) |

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

### External Services
- **Formspree** (formspree.io) - Sends the contact form to the owner's email. No package and no API key are needed in this repo. The form endpoint is `https://formspree.io/f/xoewbkvw`.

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
├── vite.config.js         # Vite configuration (includes the @ -> src alias)
├── eslint.config.js       # ESLint configuration
├── public/
│   └── case-study/
│       └── case-study.html # Qhakaza project case study page
├── src/
│   ├── main.jsx           # React entry point
│   ├── App.jsx            # Main application component (wraps sections in ScrollGlobe)
│   ├── App.css            # Global app styles
│   ├── index.css          # Tailwind theme tokens, smooth scroll, marquee animation
│   ├── lib/
│   │   └── utils.js       # cn() class name helper
│   ├── assets/
│   │   ├── PortfolioWeb.png
│   │   ├── AboutMeWeb.jpg
│   │   ├── ProjectPic.jpeg
│   │   └── globe.jpeg     # Earth texture used by the globe
│   └── components/
│       ├── NavBar.jsx     # Navigation bar file (not rendered in App.jsx)
│       ├── HeroPage.jsx   # Home, stats, marquee and About sections
│       ├── ProjectPage.jsx# Projects grid and Qhakaza case study link
│       ├── DitherCard.jsx # Hover-to-colour project card
│       ├── dither-card-utils/
│       │   ├── dither.js       # Dot pattern math (Atkinson dither, brightness)
│       │   ├── studies.js      # Fallback art when a card has no image
│       │   └── dither-card.css # Card styles and transitions
│       ├── ui/
│       │   ├── landing-page.jsx # ScrollGlobe: globe motion, progress bar, dot nav
│       │   └── globe.jsx        # The rotating Earth sphere
│       ├── ContactPage.jsx# Contact form component
│       └── Footer.jsx     # Footer component
└── dist/                  # Production build output
```

## 🎨 Components

### ScrollGlobe (`ui/landing-page.jsx`) and Globe (`ui/globe.jsx`)
Wraps all page sections in `App.jsx`. Features:
- A fixed rotating earth globe behind the content
- The globe moves and resizes to a set position for each section as you scroll
- The globe dims on the last section so the content stays readable
- A thin progress bar at the top shows how far down the page you are
- A vertical row of dots on the right jumps to each section
- Scroll handling is throttled with `requestAnimationFrame`
- Adapted from the ScrollGlobe landing page by Umair Waheed on 21st.dev (see License)

### NavBar
Fixed navigation bar file with links to all sections (Home, About, Projects, Contact) and a mobile menu. Note: `App.jsx` does not render `NavBar` at the moment. The section dots in `ScrollGlobe` handle navigation.

### HeroPage
Combines the hero, stats, marquee and about sections:
- Headline with gradient text, two buttons (View My Work, Contact Me) and a preview image
- Quick Stats bar with three numbers: projects, clients and commitment
- Tech marquee that scrolls the stack list across the screen
- About Me bio section
- Technical skills (HTML, CSS/TailwindCSS, JavaScript, React, Node.js, Express, REST APIs, Git/GitHub)
- Soft skills (Problem Solving, Time Management, Adaptable, Communication, Teamwork)

### ProjectPage
Displays projects in a responsive grid:
- 6 projects displayed as `DitherCard` cards in the `night` theme
- Each card shows a title, a short meta line, a year and the project picture
- Hover or focus turns the picture from a coarse dot print into full colour
- Clicking a card opens the live deployment in a new tab
- A separate Qhakaza Art Collective block with a short summary and a link to `/case-study/case-study.html`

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
- The form sends a POST request to Formspree (`https://formspree.io/f/xoewbkvw`) with the `Accept: application/json` and `Content-Type: application/json` headers, so no backend runs in this repo
- The request body holds the name, email, and message fields as JSON
- A hidden `_subject` field sets the email subject
- The button shows "Sending..." and is disabled while the request is in flight
- A green message shows when the message is sent, and the form resets
- A red message shows when the request fails
- GitHub and LinkedIn social links
- Links open in new tabs

### Footer
Simple footer with a dynamic copyright year and a note that the site is front-end only.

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
- The `@` path alias that points to `src/` (used by `ui/globe.jsx`, `ui/landing-page.jsx` and `lib/utils.js`)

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

The Dither Card component and its helper files in `src/components/dither-card-utils/` are adapted from work by ham7a311 on 21st.dev and used under the MIT License.

The ScrollGlobe and Globe components (`src/components/ui/landing-page.jsx`, `src/components/ui/globe.jsx`) are adapted from the landing page by Umair Waheed on 21st.dev and used under the MIT License.
