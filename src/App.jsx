import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Process from './components/Process';
import Skills from './components/Skills';
import Contact from './pages/Contact';
import ScrollToTopButton from './components/ScrollToTopButton';
import CommandPalette from './components/CommandPalette';
import Backdrop from './components/fx/Backdrop';
import ScrollProgress from './components/fx/ScrollProgress';
import CursorGlow from './components/fx/CursorGlow';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      {/* Respects the visitor's "reduce motion" setting for every animation */}
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen overflow-x-clip transition-colors duration-300">
          <Backdrop />
          <CursorGlow />
          <ScrollProgress />
          <Navbar />
          {/* Recruiter-first flow: Overview -> Experience & Education -> How I work -> Projects -> Skills -> Contact */}
          <main className="relative z-10">
            <Home />
            <About />
            <Process />
            <Projects />
            <Skills />
            <Contact />
          </main>
          <Footer />
          <ScrollToTopButton />
          <CommandPalette />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
