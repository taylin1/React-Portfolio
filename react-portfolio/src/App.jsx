import './index.css';
import HeroPage from './components/HeroPage.jsx';
import ProjectsPage from './components/ProjectPage.jsx';
import ContactPage from './components/ContactPage.jsx';
import Footer from './components/Footer.jsx';
import ScrollGlobe from './components/ui/landing-page.jsx';
import BackgroundMusic  from './components/BackgroundMusic.jsx';

function App() {
  return (
    
    <ScrollGlobe className="bg-gradient-to-br from-background via-muted/20 to-background">
      <BackgroundMusic/>
      <HeroPage />
      <ProjectsPage />
      <ContactPage />
      <Footer />
    </ScrollGlobe>
  );
}

export default App;
