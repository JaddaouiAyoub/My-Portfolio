import { Suspense } from "react";
import { About } from "./components/About";
import Header from "./components/Header";
import { Hero } from "./components/Hero";
import ParticlesBackground from "./components/ParticlesBackground";
import { Timeline } from "./components/Timeline";
import { useTheme } from "./hooks/useTheme";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { CV } from "./components/CV";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";


function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`${theme} relative`}>
      {/* 🌀 Fond animé */}
      <ParticlesBackground darkMode={theme === "dark"} />

      {/* 🌙 Header */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      {/* 🌍 Sections principales */}
      <main className="max-w-6xl mx-auto px-4 pt-4 pb-20">
         <Hero />
         <About />
         <Timeline />
     <Suspense fallback={<div className="py-16">Chargement des projets...</div>}>
          <Projects />
        </Suspense>

        <Skills />

        <Suspense fallback={<div className="py-16">Chargement du CV...</div>}>
          <CV />
        </Suspense>

        <Contact />

        <Footer />

      </main>

      
    </div>
  );
}

export default App;
