import { MotionConfig } from 'framer-motion';
import { About } from './sections/About';
import { Activities } from './sections/Activities';
import { Contact } from './sections/Contact';
import { EducationAndSkills } from './sections/EducationAndSkills';
import { Gallery } from './sections/Gallery';
import { Hero } from './sections/Hero';
import { PhotoStrip } from './sections/PhotoStrip';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#0C0C0C] text-[#D7E2EA]">
        <Hero />
        <main>
          <PhotoStrip />
          <About />
          <EducationAndSkills />
          <Activities />
          <Gallery />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}

export default App;
