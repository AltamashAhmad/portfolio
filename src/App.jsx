import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './components/Skills';
import Contact from './pages/Contact';
import ScrollToTopButton from './components/ScrollToTopButton';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <Navbar />
        <main className="flex-grow">
          {/* Recruiter-first flow: Overview -> Experience & Education -> Featured Projects -> Technical Skills -> Contact */}
          <Home />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </ThemeProvider>
  );
}

export default App;
