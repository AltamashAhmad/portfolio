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
          {/* Keyboard users can jump past the navigation; it only shows when focused */}
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-acc focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:text-ink"
          >
            Skip to content
          </a>
          <Backdrop />
          <CursorGlow />
          <ScrollProgress />
          <Navbar />
          {/* Recruiter-first flow: Overview -> Experience & Education -> How I work -> Projects -> Skills -> Contact */}
          <main id="main" tabIndex={-1} className="relative z-10 outline-none">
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
