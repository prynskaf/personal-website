import Intro from './components/Intro/Intro';
import CvWiserCaseStudy from './components/CvWiserCaseStudy/CvWiserCaseStudy';
import Project from './components/Project/Project';
import Experience from './components/Experience/Work';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import GoogleAnalytics from './lib/googleAnalytics';

export default function Home() {
  return (
    <main id="main">
      <GoogleAnalytics />
      <Intro />
      <CvWiserCaseStudy />
      <Project />
      <Experience />
      <About />
      <Contact />
    </main>
  );
}
